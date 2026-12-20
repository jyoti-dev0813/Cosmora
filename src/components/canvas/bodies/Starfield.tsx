"use client"

import { useEffect, useMemo, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"
import { createStarfield } from "@/lib/stars"
import { starFragment, starVertex } from "@/shaders/glsl"

export function Starfield({ count, seed = 11, motion = 1 }: { count: number; seed?: number; motion?: number }) {
  const material = useRef<THREE.ShaderMaterial>(null)
  const geometry = useMemo(() => createStarfield(count, seed), [count, seed])
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: 1 },
    }),
    [],
  )

  useEffect(() => () => geometry.dispose(), [geometry])

  useFrame((state, delta) => {
    if (!material.current) return
    material.current.uniforms.uTime.value += delta * motion
    material.current.uniforms.uPixelRatio.value = state.gl.getPixelRatio()
  })

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={starVertex}
        fragmentShader={starFragment}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </points>
  )
}
