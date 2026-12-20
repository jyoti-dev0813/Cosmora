"use client"

import { Suspense, useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import * as THREE from "three"
import { getPlanet } from "@/data/planets"
import { hasWebGL } from "@/lib/webgl"
import { useQuality } from "@/hooks/useQuality"
import { WebGLFallback } from "@/components/ui/WebGLFallback"
import { BlackHole } from "@/components/canvas/bodies/BlackHole"
import { NebulaCard } from "@/components/canvas/bodies/NebulaClouds"
import { ProceduralPlanet } from "@/components/canvas/bodies/ProceduralPlanet"
import { SpiralGalaxy } from "@/components/canvas/bodies/SpiralGalaxy"

function Stage({ id }: { id: string }) {
  const group = useRef<THREE.Group>(null)
  const quality = useQuality()
  const planet = id === "saturn" || id === "earth" ? getPlanet(id) : null

  useFrame((_, delta) => {
    if (group.current && !quality.reduced) group.current.rotation.y += delta * 0.18
  })

  return (
    <group ref={group}>
      {planet ? (
        <ProceduralPlanet body={planet} radius={id === "saturn" ? 0.55 : 0.7} segments={quality.segments} motion={quality.reduced ? 0 : 1} />
      ) : null}
      {id === "orion" ? <NebulaCard /> : null}
      {id === "m87" ? <BlackHole scale={0.85} motion={quality.reduced ? 0 : 1} /> : null}
      {id === "milky-way" ? (
        <SpiralGalaxy count={quality.tier === "low" ? 700 : 1400} radius={1.35} core="#fff1cc" arm="#8d7cff" motion={quality.reduced ? 0 : 1} />
      ) : null}
    </group>
  )
}

export default function ObjectStage({ id }: { id: string }) {
  const quality = useQuality()
  if (!hasWebGL()) return <WebGLFallback />

  return (
    <Canvas
      className="h-full w-full"
      camera={{ position: [0, 0.35, 3.15], fov: 38, near: 0.1, far: 40 }}
      dpr={Math.min(quality.dpr, 1.25)}
      gl={{ antialias: quality.tier !== "low", alpha: true, stencil: false }}
      onCreated={({ gl }) => gl.setClearColor("#070b16", 1)}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.2} />
        <pointLight position={[2.4, 1.8, 2.2]} intensity={12} color="#ffc891" />
        <Stage id={id} />
      </Suspense>
    </Canvas>
  )
}
