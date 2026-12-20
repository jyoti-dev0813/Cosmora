"use client"

import { useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import * as THREE from "three"
import type { CraftType } from "@/data/missions"
import { hasWebGL } from "@/lib/webgl"
import { useQuality } from "@/hooks/useQuality"
import { WebGLFallback } from "@/components/ui/WebGLFallback"

function Hull({ color = "#d5deea" }: { color?: string }) {
  return <meshStandardMaterial color={color} roughness={0.45} metalness={0.55} />
}

function Schematic({ type }: { type: CraftType }) {
  const group = useRef<THREE.Group>(null)
  const quality = useQuality()

  useFrame((_, delta) => {
    if (group.current && !quality.reduced) group.current.rotation.y += delta * 0.25
  })

  return (
    <group ref={group}>
      {type === "telescope" ? (
        <>
          <mesh rotation={[0.2, 0, Math.PI / 2]} position={[0, 0, 0]}>
            <cylinderGeometry args={[0.28, 0.34, 1.5, 24]} />
            <Hull color="#e8eef8" />
          </mesh>
          <mesh position={[0, -0.15, 0]}>
            <boxGeometry args={[0.7, 0.45, 0.7]} />
            <Hull color="#9aa8be" />
          </mesh>
          <mesh position={[0, 0.15, 0.85]} rotation={[0.15, 0, 0]}>
            <boxGeometry args={[1.5, 0.05, 0.55]} />
            <Hull color="#8eb7ff" />
          </mesh>
        </>
      ) : null}
      {type === "rover" ? (
        <>
          <mesh position={[0, 0.28, 0]}>
            <boxGeometry args={[1.1, 0.32, 0.7]} />
            <Hull color="#f0c27a" />
          </mesh>
          <mesh position={[-0.15, 0.62, 0.15]}>
            <boxGeometry args={[0.28, 0.16, 0.28]} />
            <Hull />
          </mesh>
          <mesh position={[-0.15, 0.95, 0.15]}>
            <cylinderGeometry args={[0.03, 0.03, 0.55, 8]} />
            <Hull color="#d7e6ff" />
          </mesh>
          {[-0.4, 0, 0.4].map((z) =>
            [-0.42, 0.42].map((x) => (
              <mesh key={`${x}-${z}`} position={[x, 0.08, z]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.12, 0.12, 0.1, 12]} />
                <Hull color="#5d6775" />
              </mesh>
            )),
          )}
        </>
      ) : null}
      {type === "crew" ? (
        <>
          <mesh position={[0, 0.45, 0]}>
            <coneGeometry args={[0.38, 0.7, 24]} />
            <Hull color="#f4f7fb" />
          </mesh>
          <mesh position={[0, -0.15, 0]}>
            <cylinderGeometry args={[0.38, 0.38, 0.7, 24]} />
            <Hull color="#c5d0e0" />
          </mesh>
          <mesh position={[0, -0.7, 0]}>
            <cylinderGeometry args={[0.22, 0.32, 0.4, 20]} />
            <Hull color="#8d98aa" />
          </mesh>
        </>
      ) : null}
      {type === "flyby" || type === "orbiter" ? (
        <>
          <mesh>
            <boxGeometry args={[0.7, 0.55, 0.9]} />
            <Hull color={type === "orbiter" ? "#d9c7a2" : "#d5deea"} />
          </mesh>
          <mesh position={[0, 0.48, -0.15]} rotation={[0.5, 0, 0]}>
            <cylinderGeometry args={[0.42, 0.42, 0.06, 28]} />
            <Hull color="#f7fbff" />
          </mesh>
          <mesh position={[0.7, 0, 0]}>
            <boxGeometry args={[0.7, 0.04, 0.35]} />
            <Hull color="#7eb6ff" />
          </mesh>
          <mesh position={[-0.7, 0, 0]}>
            <boxGeometry args={[0.7, 0.04, 0.35]} />
            <Hull color="#7eb6ff" />
          </mesh>
          {type === "orbiter" ? (
            <mesh position={[0, -0.45, 0]}>
              <cylinderGeometry args={[0.12, 0.12, 0.55, 12]} />
              <Hull color="#9aa4b5" />
            </mesh>
          ) : null}
        </>
      ) : null}
    </group>
  )
}

export default function CraftCanvas({ type }: { type: CraftType }) {
  const quality = useQuality()
  if (!hasWebGL()) return <WebGLFallback />

  return (
    <Canvas
      className="h-full w-full"
      camera={{ position: [2.5, 1.45, 2.7], fov: 36 }}
      dpr={Math.min(quality.dpr, 1.25)}
      gl={{ alpha: true, antialias: true, stencil: false }}
      onCreated={({ gl }) => gl.setClearColor("#000000", 0)}
    >
      <ambientLight intensity={0.45} />
      <directionalLight position={[3, 4, 2]} intensity={2.2} color="#fff4e4" />
      <pointLight position={[-2, 1, -2]} intensity={4} color="#7eb6ff" />
      <Schematic type={type} />
      <OrbitControls enablePan={false} autoRotate={!quality.reduced} autoRotateSpeed={0.7} minDistance={2} maxDistance={6} />
    </Canvas>
  )
}
