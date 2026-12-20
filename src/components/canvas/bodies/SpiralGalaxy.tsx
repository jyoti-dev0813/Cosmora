"use client"

import { useEffect, useMemo, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"
import { createSpiral } from "@/lib/stars"
import { bindSelect } from "@/components/canvas/bindSelect"

export function SpiralGalaxy({
  count,
  radius,
  arms = 4,
  core,
  arm,
  seed = 5,
  spin = 1,
  motion = 1,
  onSelect,
}: {
  count: number
  radius: number
  arms?: number
  core: string
  arm: string
  seed?: number
  spin?: number
  motion?: number
  onSelect?: () => void
}) {
  const points = useRef<THREE.Points>(null)
  const geometry = useMemo(
    () => createSpiral({ count, radius, arms, core, arm, seed }),
    [count, radius, arms, core, arm, seed],
  )
  const sprite = useMemo(() => {
    const canvas = document.createElement("canvas")
    canvas.width = 64
    canvas.height = 64
    const context = canvas.getContext("2d")
    if (!context) return null
    const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32)
    gradient.addColorStop(0, "rgba(255,255,255,1)")
    gradient.addColorStop(0.4, "rgba(255,255,255,0.55)")
    gradient.addColorStop(1, "rgba(255,255,255,0)")
    context.fillStyle = gradient
    context.fillRect(0, 0, 64, 64)
    const texture = new THREE.CanvasTexture(canvas)
    texture.needsUpdate = true
    return texture
  }, [])

  useEffect(
    () => () => {
      geometry.dispose()
      sprite?.dispose()
    },
    [geometry, sprite],
  )

  useFrame((_, delta) => {
    if (points.current) points.current.rotation.y += delta * 0.05 * spin * motion
  })

  return (
    <group>
      <points ref={points} geometry={geometry}>
        <pointsMaterial
          map={sprite ?? undefined}
          size={radius * 0.02}
          alphaTest={0.04}
          sizeAttenuation
          vertexColors
          transparent
          opacity={0.95}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </points>
      <mesh {...bindSelect(onSelect)}>
        <sphereGeometry args={[radius * 0.72, 18, 18]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
    </group>
  )
}
