"use client"

import { useMemo } from "react"
import { bindSelect } from "@/components/canvas/bindSelect"

const bright = [
  [0, 0, 0, 0.09],
  [0.28, 0.08, 0.05, 0.06],
  [-0.22, 0.16, -0.08, 0.055],
  [0.12, -0.2, 0.16, 0.05],
  [-0.34, -0.06, 0.12, 0.045],
  [0.4, 0.18, -0.2, 0.04],
  [-0.08, 0.32, 0.18, 0.038],
  [0.18, 0.22, -0.28, 0.034],
  [-0.42, 0.04, -0.16, 0.03],
] as const

export function StarCluster({ onSelect }: { onSelect?: () => void }) {
  const stars = useMemo(() => bright, [])
  return (
    <group>
      {stars.map((star) => (
        <mesh key={star.join("-")} position={[star[0], star[1], star[2]]}>
          <sphereGeometry args={[star[3], 16, 16]} />
          <meshBasicMaterial color="#e7f4ff" toneMapped={false} />
        </mesh>
      ))}
      <mesh {...bindSelect(onSelect)}>
        <sphereGeometry args={[0.7, 16, 16]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
    </group>
  )
}
