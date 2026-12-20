"use client"

import { useMemo, useRef, type RefObject } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"
import type { StoryProgress } from "@/lib/story"
import { nebulaFragment, nebulaVertex } from "@/shaders/glsl"

const layouts = [
  {
    position: [-2.2, 0.45, -4.4] as [number, number, number],
    scale: [7.2, 4.4, 1] as [number, number, number],
    rotation: [0.15, 0.35, 0.1] as [number, number, number],
    colors: ["#120818", "#3c1d86", "#6d5cff"] as [string, string, string],
    seed: 1.1,
  },
  {
    position: [3.2, -0.45, -6.6] as [number, number, number],
    scale: [8.6, 5.1, 1] as [number, number, number],
    rotation: [-0.2, -0.4, 0.05] as [number, number, number],
    colors: ["#07111f", "#164888", "#49c8ff"] as [string, string, string],
    seed: 2.6,
  },
  {
    position: [0.2, 1.05, -8.8] as [number, number, number],
    scale: [11, 6.2, 1] as [number, number, number],
    rotation: [0.18, 0.05, -0.25] as [number, number, number],
    colors: ["#160818", "#8a35c8", "#ff86d0"] as [string, string, string],
    seed: 3.4,
  },
]

function NebulaPlane({
  layout,
  warp,
}: {
  layout: (typeof layouts)[number]
  warp?: RefObject<StoryProgress>
}) {
  const material = useRef<THREE.ShaderMaterial>(null)
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSeed: { value: layout.seed },
      uAlpha: { value: 0.72 },
      uWarp: { value: 0 },
      uColorA: { value: new THREE.Color(layout.colors[0]) },
      uColorB: { value: new THREE.Color(layout.colors[1]) },
      uColorC: { value: new THREE.Color(layout.colors[2]) },
    }),
    [layout],
  )

  useFrame((_, delta) => {
    if (!material.current) return
    material.current.uniforms.uTime.value += delta
    material.current.uniforms.uWarp.value = warp?.current?.warp ?? 0
  })

  return (
    <mesh position={layout.position} scale={layout.scale} rotation={layout.rotation}>
      <planeGeometry args={[1, 1, 1, 1]} />
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={nebulaVertex}
        fragmentShader={nebulaFragment}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </mesh>
  )
}

export function NebulaClouds({
  count,
  warp,
}: {
  count: number
  warp?: RefObject<StoryProgress>
}) {
  return (
    <group>
      {layouts.slice(0, count).map((layout) => (
        <NebulaPlane key={layout.seed} layout={layout} warp={warp} />
      ))}
    </group>
  )
}

export function NebulaCard({
  colors = ["#140820", "#5a2ca8", "#ff8ad8"] as [string, string, string],
  seed = 2,
}: {
  colors?: [string, string, string]
  seed?: number
}) {
  return (
    <NebulaPlane
      layout={{
        position: [0, 0, 0],
        scale: [3.4, 2.2, 1],
        rotation: [0, 0, 0.2],
        colors,
        seed,
      }}
    />
  )
}
