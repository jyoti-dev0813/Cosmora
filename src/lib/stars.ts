import * as THREE from "three"

function mulberry32(seed: number) {
  let state = seed
  return () => {
    state += 0x6d2b79f5
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const palette = [
  new THREE.Color("#f7fbff"),
  new THREE.Color("#c9e7ff"),
  new THREE.Color("#ffe4c2"),
  new THREE.Color("#d7d4ff"),
]

export function createStarfield(count: number, seed = 7) {
  const random = mulberry32(seed)
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const scales = new Float32Array(count)
  const phases = new Float32Array(count)
  const color = new THREE.Color()

  for (let i = 0; i < count; i += 1) {
    const disk = i < count * 0.28
    const radius = disk ? 18 + random() * 46 : 14 + Math.pow(random(), 0.55) * 58
    const theta = random() * Math.PI * 2
    const phi = disk
      ? Math.PI / 2 + (random() - 0.5) * 0.18
      : Math.acos(2 * random() - 1)
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * (disk ? 0.22 : 0.72)
    positions[i * 3 + 2] = radius * Math.cos(phi)
    color.copy(palette[Math.floor(random() * palette.length)])
    colors[i * 3] = color.r
    colors[i * 3 + 1] = color.g
    colors[i * 3 + 2] = color.b
    scales[i] = disk ? 0.7 + random() * 1.5 : 0.45 + random() * 1.8
    phases[i] = random() * Math.PI * 2
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute("aColor", new THREE.BufferAttribute(colors, 3))
  geometry.setAttribute("aScale", new THREE.BufferAttribute(scales, 1))
  geometry.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1))
  geometry.computeBoundingSphere()
  return geometry
}

export function createSpiral({
  count,
  radius,
  arms,
  core,
  arm,
  seed = 3,
}: {
  count: number
  radius: number
  arms: number
  core: string
  arm: string
  seed?: number
}) {
  const random = mulberry32(seed)
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const coreColor = new THREE.Color(core)
  const armColor = new THREE.Color(arm)
  const mixed = new THREE.Color()

  for (let i = 0; i < count; i += 1) {
    const armIndex = i % arms
    const along = Math.pow(random(), 0.72)
    const angle = along * Math.PI * 5.2 + (armIndex / arms) * Math.PI * 2
    const spread = (random() - 0.5) * radius * 0.16 * (0.25 + along)
    const r = along * radius
    positions[i * 3] = Math.cos(angle) * r + Math.cos(angle + 1.2) * spread
    positions[i * 3 + 1] = (random() - 0.5) * radius * 0.045 * (1.2 - along)
    positions[i * 3 + 2] = Math.sin(angle) * r + Math.sin(angle + 1.2) * spread
    mixed.copy(coreColor).lerp(armColor, along)
    colors[i * 3] = mixed.r
    colors[i * 3 + 1] = mixed.g
    colors[i * 3 + 2] = mixed.b
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3))
  geometry.computeBoundingSphere()
  return geometry
}
