"use client"

import { useMemo, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"
import { morphFragment, morphVertex } from "@/shaders/glsl"

export function MorphBody({ motion = 1 }: { motion?: number }) {
  const material = useRef<THREE.ShaderMaterial>(null)
  const mesh = useRef<THREE.Mesh>(null)
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uAmount: { value: 0.28 },
      uColor: { value: new THREE.Color("#8ea4c6") },
    }),
    [],
  )

  useFrame((state, delta) => {
    if (material.current) material.current.uniforms.uTime.value += delta * motion
    if (mesh.current) {
      mesh.current.position.x = 3.35 + Math.sin(state.clock.elapsedTime * 0.15) * 0.18
      mesh.current.rotation.y += delta * 0.2 * motion
      mesh.current.rotation.z += delta * 0.07 * motion
    }
  })

  return (
    <mesh ref={mesh} position={[3.35, -0.55, 1.35]}>
      <icosahedronGeometry args={[0.22, 4]} />
      <shaderMaterial ref={material} uniforms={uniforms} vertexShader={morphVertex} fragmentShader={morphFragment} />
    </mesh>
  )
}
