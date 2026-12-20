"use client"

import { useMemo, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"
import type { CelestialBody } from "@/data/planets"
import { shaderKindValue } from "@/data/planets"
import {
  atmosphereFragment,
  atmosphereVertex,
  cloudFragment,
  diskVertex,
  energyFragment,
  planetFragment,
  ringFragment,
  surfaceVertex,
} from "@/shaders/glsl"
import { bindSelect } from "@/components/canvas/bindSelect"

type Props = {
  body: CelestialBody
  radius?: number
  selected?: boolean
  segments: number
  motion: number
  onSelect?: () => void
}

export function ProceduralPlanet({
  body,
  radius,
  selected = false,
  segments,
  motion,
  onSelect,
}: Props) {
  const surface = useRef<THREE.ShaderMaterial>(null)
  const clouds = useRef<THREE.ShaderMaterial>(null)
  const atmosphere = useRef<THREE.ShaderMaterial>(null)
  const energy = useRef<THREE.ShaderMaterial>(null)
  const spin = useRef<THREE.Mesh>(null)
  const cloudMesh = useRef<THREE.Mesh>(null)
  const size = radius ?? body.sceneRadius

  const surfaceUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSeed: { value: body.phase * 2.7 + body.orbitRadius },
      uKind: { value: shaderKindValue[body.shader] },
      uColorA: { value: new THREE.Color(body.colors[0]) },
      uColorB: { value: new THREE.Color(body.colors[1]) },
      uColorC: { value: new THREE.Color(body.colors[2]) },
      uSelected: { value: 0 },
      uSpot: { value: body.spot ? 1 : 0 },
      uLightDir: { value: new THREE.Vector3(0.45, 0.62, 0.7).normalize() },
    }),
    [body],
  )

  const cloudUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSeed: { value: body.phase + 4 },
    }),
    [body.phase],
  )

  const atmosphereUniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color(body.atmosphere.color) },
      uIntensity: { value: body.atmosphere.intensity },
      uPower: { value: body.atmosphere.power },
    }),
    [body.atmosphere],
  )

  const ringUniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color(body.rings?.color ?? "#ffffff") },
    }),
    [body.rings],
  )

  const energyUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColor: { value: new THREE.Color("#9be7ff") },
    }),
    [],
  )

  useFrame((state, delta) => {
    const step = delta * motion
    if (spin.current) spin.current.rotation.y += step * body.spin
    if (cloudMesh.current) cloudMesh.current.rotation.y += step * body.spin * 1.2
    const live = surface.current?.uniforms
    if (live) {
      live.uTime.value += step
      live.uSelected.value = THREE.MathUtils.lerp(live.uSelected.value, selected ? 1 : 0, 0.08)
      live.uLightDir.value.set(0.4 + state.pointer.x * 0.85, 0.55 + state.pointer.y * 0.45, 0.75).normalize()
    }
    if (clouds.current) clouds.current.uniforms.uTime.value += step
    if (energy.current) energy.current.uniforms.uTime.value = state.clock.elapsedTime
  })

  return (
    <group rotation={[0, 0, body.axialTilt]}>
      <mesh ref={spin} castShadow={false} receiveShadow={false} {...bindSelect(onSelect)}>
        <sphereGeometry args={[size, segments, segments]} />
        <shaderMaterial
          ref={surface}
          uniforms={surfaceUniforms}
          vertexShader={surfaceVertex}
          fragmentShader={planetFragment}
        />
      </mesh>
      {body.clouds ? (
        <mesh ref={cloudMesh} scale={1.025}>
          <sphereGeometry args={[size, Math.max(20, Math.floor(segments / 1.4)), Math.max(20, Math.floor(segments / 1.4))]} />
          <shaderMaterial
            ref={clouds}
            uniforms={cloudUniforms}
            vertexShader={surfaceVertex}
            fragmentShader={cloudFragment}
            transparent
            depthWrite={false}
          />
        </mesh>
      ) : null}
      <mesh scale={1.12}>
        <sphereGeometry args={[size, Math.max(24, Math.floor(segments / 1.5)), Math.max(24, Math.floor(segments / 1.5))]} />
        <shaderMaterial
          ref={atmosphere}
          uniforms={atmosphereUniforms}
          vertexShader={atmosphereVertex}
          fragmentShader={atmosphereFragment}
          transparent
          depthWrite={false}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>
      {body.rings ? (
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[size * body.rings.inner, size * body.rings.outer, 128]} />
          <shaderMaterial
            uniforms={ringUniforms}
            vertexShader={diskVertex}
            fragmentShader={ringFragment}
            transparent
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      ) : null}
      {selected ? (
        <mesh scale={1.28}>
          <sphereGeometry args={[size, 32, 32]} />
          <shaderMaterial
            ref={energy}
            uniforms={energyUniforms}
            vertexShader={atmosphereVertex}
            fragmentShader={energyFragment}
            transparent
            depthWrite={false}
            side={THREE.BackSide}
            blending={THREE.AdditiveBlending}
            toneMapped={false}
          />
        </mesh>
      ) : null}
    </group>
  )
}
