"use client"

import { useMemo, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"
import { atmosphereFragment, atmosphereVertex, sunFragment, surfaceVertex } from "@/shaders/glsl"
import { bindSelect } from "@/components/canvas/bindSelect"

export function CentralStar({
  radius = 0.62,
  selected = false,
  onSelect,
}: {
  radius?: number
  selected?: boolean
  onSelect?: () => void
}) {
  const surface = useRef<THREE.ShaderMaterial>(null)
  const corona = useRef<THREE.Mesh>(null)
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uIntensity: { value: 1.15 },
    }),
    [],
  )
  const coronaUniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color("#ffb15a") },
      uIntensity: { value: selected ? 1.15 : 0.85 },
      uPower: { value: 2.1 },
    }),
    [selected],
  )

  useFrame((state, delta) => {
    if (surface.current) surface.current.uniforms.uTime.value += delta
    if (corona.current) {
      corona.current.position.x = state.pointer.x * 0.06
      corona.current.position.y = state.pointer.y * 0.04
    }
  })

  return (
    <group>
      <mesh {...bindSelect(onSelect)}>
        <sphereGeometry args={[radius, 64, 64]} />
        <shaderMaterial
          ref={surface}
          uniforms={uniforms}
          vertexShader={surfaceVertex}
          fragmentShader={sunFragment}
          toneMapped={false}
        />
      </mesh>
      <mesh ref={corona} scale={1.55}>
        <sphereGeometry args={[radius, 40, 40]} />
        <shaderMaterial
          uniforms={coronaUniforms}
          vertexShader={atmosphereVertex}
          fragmentShader={atmosphereFragment}
          transparent
          depthWrite={false}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>
      <pointLight position={[0, 0, 0]} intensity={28} distance={36} color="#ffc891" />
    </group>
  )
}
