"use client"

import { useMemo, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"
import { diskFragment, diskVertex } from "@/shaders/glsl"
import { bindSelect } from "@/components/canvas/bindSelect"

export function BlackHole({
  scale = 1,
  motion = 1,
  onSelect,
}: {
  scale?: number
  motion?: number
  onSelect?: () => void
}) {
  const material = useRef<THREE.ShaderMaterial>(null)
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color("#ffd7a1") },
      uColorB: { value: new THREE.Color("#6aa7ff") },
    }),
    [],
  )

  useFrame((_, delta) => {
    if (material.current) material.current.uniforms.uTime.value += delta * motion
  })

  return (
    <group scale={scale}>
      <mesh {...bindSelect(onSelect)}>
        <sphereGeometry args={[0.28, 32, 32]} />
        <meshBasicMaterial color="#010102" />
      </mesh>
      <mesh rotation={[1.05, 0.15, 0.35]}>
        <circleGeometry args={[1.85, 96]} />
        <shaderMaterial
          ref={material}
          uniforms={uniforms}
          vertexShader={diskVertex}
          fragmentShader={diskFragment}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>
      <mesh rotation={[1.05, 0.15, 0.35]}>
        <ringGeometry args={[0.36, 0.43, 80]} />
        <meshBasicMaterial color="#fff4dc" transparent opacity={0.9} side={THREE.DoubleSide} toneMapped={false} />
      </mesh>
      <mesh {...bindSelect(onSelect)}>
        <sphereGeometry args={[1.15, 16, 16]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
    </group>
  )
}
