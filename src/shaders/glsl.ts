export const noiseGlsl = /* glsl */ `
float hash13(vec3 p3) {
  p3 = fract(p3 * 0.1031);
  p3 += dot(p3, p3.zyx + 31.32);
  return fract((p3.x + p3.y) * p3.z);
}

float noise3(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash13(i), hash13(i + vec3(1.0, 0.0, 0.0)), f.x),
        mix(hash13(i + vec3(0.0, 1.0, 0.0)), hash13(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
    mix(mix(hash13(i + vec3(0.0, 0.0, 1.0)), hash13(i + vec3(1.0, 0.0, 1.0)), f.x),
        mix(hash13(i + vec3(0.0, 1.0, 1.0)), hash13(i + vec3(1.0, 1.0, 1.0)), f.x), f.y),
    f.z
  );
}

float fbm(vec3 p) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 5; i++) {
    value += amplitude * noise3(p);
    p = p.yzx * 2.03 + vec3(1.7, 9.2, 3.4);
    amplitude *= 0.5;
  }
  return value;
}
`

export const surfaceVertex = /* glsl */ `
varying vec3 vObj;
varying vec3 vNormalW;
varying vec3 vN;
varying vec3 vView;

void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vec4 mv = viewMatrix * world;
  vObj = position;
  vNormalW = normalize(mat3(modelMatrix) * normal);
  vN = normalize(normalMatrix * normal);
  vView = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}
`

export const sunFragment = /* glsl */ `
${noiseGlsl}
uniform float uTime;
uniform float uIntensity;
varying vec3 vObj;
varying vec3 vN;
varying vec3 vView;

void main() {
  vec3 sp = normalize(vObj) * 2.8;
  float n = fbm(sp + vec3(uTime * 0.11, uTime * 0.05, 0.0));
  float gran = fbm(sp * 3.4 - vec3(uTime * 0.07));
  vec3 core = vec3(1.0, 0.72, 0.28);
  vec3 mid = vec3(1.0, 0.42, 0.08);
  vec3 hot = vec3(1.0, 0.95, 0.75);
  vec3 color = mix(mid, core, n);
  color = mix(color, hot, smoothstep(0.45, 0.85, gran));
  float fres = pow(1.0 - max(dot(normalize(vN), normalize(vView)), 0.0), 1.7);
  color += fres * vec3(1.0, 0.62, 0.22) * 0.85;
  color *= uIntensity;
  gl_FragColor = vec4(color, 1.0);
}
`

export const atmosphereVertex = /* glsl */ `
varying vec3 vN;
varying vec3 vView;

void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vN = normalize(normalMatrix * normal);
  vView = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}
`

export const atmosphereFragment = /* glsl */ `
uniform vec3 uColor;
uniform float uIntensity;
uniform float uPower;
varying vec3 vN;
varying vec3 vView;

void main() {
  float fres = pow(1.0 - max(dot(normalize(vN), normalize(vView)), 0.0), uPower);
  gl_FragColor = vec4(uColor, fres * uIntensity);
}
`

export const planetFragment = /* glsl */ `
${noiseGlsl}
uniform float uTime;
uniform float uSeed;
uniform float uKind;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;
uniform float uSelected;
uniform float uSpot;
uniform vec3 uLightDir;
varying vec3 vObj;
varying vec3 vNormalW;
varying vec3 vN;
varying vec3 vView;

void main() {
  vec3 sp = vObj * 2.6 + vec3(uSeed);
  vec3 polar = normalize(vObj);
  vec3 color = uColorA;

  if (uKind < 0.5) {
    float height = fbm(sp);
    float crater = smoothstep(0.6, 0.82, noise3(sp * 3.2));
    color = mix(uColorA, uColorB, height);
    color = mix(color, uColorC, crater * 0.65);
  } else if (uKind < 1.5) {
    float land = fbm(sp * 1.15);
    float coast = smoothstep(0.46, 0.58, land);
    color = mix(uColorA, uColorB, coast);
    float ice = smoothstep(0.72, 0.92, abs(polar.y));
    color = mix(color, uColorC, ice);
    float desert = smoothstep(0.62, 0.8, noise3(sp * 2.4));
    color = mix(color, uColorB * 1.15, desert * coast * 0.35);
  } else if (uKind < 2.5) {
    float veil = fbm(sp * 1.5 + vec3(0.0, uTime * 0.015, 0.0));
    color = mix(uColorA, uColorB, veil);
    color = mix(color, uColorC, smoothstep(0.62, 0.9, veil) * 0.45);
  } else if (uKind < 3.5) {
    float warp = fbm(sp * 1.8);
    float bands = sin(polar.y * 26.0 + warp * 2.6 + uTime * 0.12);
    color = mix(uColorA, uColorB, smoothstep(-0.35, 0.9, bands));
    color = mix(color, uColorC, smoothstep(0.45, 0.95, bands) * 0.28);
    vec3 spotCenter = vec3(0.72, -0.18, 0.62);
    float spot = smoothstep(0.22, 0.02, length(polar - spotCenter));
    color = mix(color, vec3(0.62, 0.24, 0.16), spot * uSpot);
  } else {
    float warp = fbm(sp * 1.4);
    float bands = sin(polar.y * 16.0 + warp * 2.0);
    color = mix(uColorA, uColorB, bands * 0.5 + 0.5);
    float crack = smoothstep(0.78, 0.96, abs(sin(sp.x * 7.0 + noise3(sp) * 5.0)));
    color = mix(color, uColorC, (1.0 - crack) * 0.22);
  }

  float lambert = max(dot(normalize(vNormalW), normalize(uLightDir)), 0.0);
  float fres = pow(1.0 - max(dot(normalize(vN), normalize(vView)), 0.0), 2.2);
  color *= 0.22 + lambert * 0.95;
  color += fres * mix(uColorB, vec3(0.85, 0.95, 1.0), 0.4) * 0.18;
  color += uSelected * (0.08 + fres * 0.28);
  gl_FragColor = vec4(color, 1.0);
}
`

export const cloudFragment = /* glsl */ `
${noiseGlsl}
uniform float uTime;
uniform float uSeed;
varying vec3 vObj;
varying vec3 vN;
varying vec3 vView;

void main() {
  float cloud = fbm(vObj * 3.1 + vec3(uTime * 0.02, uSeed, 0.0));
  float alpha = smoothstep(0.5, 0.74, cloud);
  float fres = pow(1.0 - max(dot(normalize(vN), normalize(vView)), 0.0), 1.6);
  alpha *= 0.72 + fres * 0.35;
  gl_FragColor = vec4(vec3(0.95, 0.97, 1.0), alpha * 0.55);
}
`

export const ringFragment = /* glsl */ `
uniform vec3 uColor;
varying vec3 vObj;

void main() {
  float radial = length(vObj.xy);
  float bands = 0.55 + 0.45 * sin(radial * 90.0);
  float gaps = smoothstep(0.15, 0.85, 0.5 + 0.5 * sin(radial * 34.0 + 1.7));
  float shade = 0.7 + 0.3 * sin(radial * 18.0);
  gl_FragColor = vec4(uColor * shade, 0.72 * bands * gaps);
}
`

export const nebulaVertex = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

export const nebulaFragment = /* glsl */ `
${noiseGlsl}
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform float uWarp;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;
varying vec2 vUv;

void main() {
  vec2 centered = vUv - 0.5;
  vec2 uv = vUv + centered * uWarp * 0.35;
  float n = fbm(vec3(uv * 2.4, uSeed + uTime * 0.025));
  float detail = fbm(vec3(uv * 5.5, uSeed * 1.7 - uTime * 0.02));
  float mask = smoothstep(0.18, 0.82, n);
  mask *= 1.0 - smoothstep(0.25, 0.72, length(centered));
  vec3 color = mix(uColorA, uColorB, n);
  color = mix(color, uColorC, detail);
  gl_FragColor = vec4(color, mask * uAlpha);
}
`

export const starVertex = /* glsl */ `
attribute float aScale;
attribute float aPhase;
attribute vec3 aColor;
uniform float uTime;
uniform float uPixelRatio;
varying float vTwinkle;
varying vec3 vColor;

void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vTwinkle = 0.62 + 0.38 * sin(uTime * 1.6 + aPhase);
  vColor = aColor;
  gl_PointSize = clamp(aScale * uPixelRatio * vTwinkle * (150.0 / max(1.0, -mv.z)), 0.4, 6.5);
  gl_Position = projectionMatrix * mv;
}
`

export const starFragment = /* glsl */ `
varying float vTwinkle;
varying vec3 vColor;

void main() {
  float d = length(gl_PointCoord - vec2(0.5));
  if (d > 0.5) discard;
  float alpha = smoothstep(0.5, 0.08, d) * vTwinkle;
  gl_FragColor = vec4(vColor, alpha);
}
`

export const energyFragment = /* glsl */ `
uniform float uTime;
uniform vec3 uColor;
varying vec3 vN;
varying vec3 vView;

void main() {
  float fres = pow(1.0 - abs(dot(normalize(vN), normalize(vView))), 1.35);
  float pulse = 0.65 + 0.35 * sin(uTime * 1.8);
  gl_FragColor = vec4(uColor, fres * pulse);
}
`

export const morphVertex = /* glsl */ `
${noiseGlsl}
uniform float uTime;
uniform float uAmount;
varying vec3 vN;
varying vec3 vView;

void main() {
  float n = noise3(position * 1.7 + vec3(uTime * 0.32));
  vec3 displaced = position + normal * (n - 0.42) * uAmount;
  vec4 mv = modelViewMatrix * vec4(displaced, 1.0);
  vN = normalize(normalMatrix * normal);
  vView = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}
`

export const morphFragment = /* glsl */ `
uniform vec3 uColor;
varying vec3 vN;
varying vec3 vView;

void main() {
  float fres = pow(1.0 - max(dot(normalize(vN), normalize(vView)), 0.0), 1.8);
  float lambert = max(dot(normalize(vN), normalize(vec3(0.4, 0.7, 0.5))), 0.0);
  vec3 color = uColor * (0.25 + lambert) + vec3(0.65, 0.85, 1.0) * fres * 0.45;
  gl_FragColor = vec4(color, 1.0);
}
`

export const diskVertex = /* glsl */ `
varying vec3 vObj;
varying vec2 vUv;
void main() {
  vObj = position;
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

export const diskFragment = /* glsl */ `
uniform float uTime;
uniform vec3 uColorA;
uniform vec3 uColorB;
varying vec3 vObj;

void main() {
  float r = length(vObj.xy);
  float angle = atan(vObj.y, vObj.x);
  float spin = sin(angle * 10.0 - uTime * 2.4 + r * 28.0);
  float band = 0.55 + 0.45 * spin;
  float inner = smoothstep(0.18, 0.42, r);
  float outer = 1.0 - smoothstep(1.15, 1.85, r);
  vec3 color = mix(uColorA, uColorB, clamp(r / 1.8, 0.0, 1.0));
  color *= 0.65 + 0.55 * band;
  float alpha = inner * outer * (0.35 + 0.65 * band);
  gl_FragColor = vec4(color, alpha);
}
`
