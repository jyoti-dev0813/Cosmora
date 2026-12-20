"use client"

import { Suspense, useState, type RefObject } from "react"
import { Canvas } from "@react-three/fiber"
import type { StoryProgress } from "@/lib/story"
import { hasWebGL } from "@/lib/webgl"
import { useDocumentVisible } from "@/hooks/useOnScreen"
import { useQuality } from "@/hooks/useQuality"
import { WebGLFallback } from "@/components/ui/WebGLFallback"
import { GalaxyWorld } from "@/components/canvas/galaxy/GalaxyWorld"

export default function GalaxyCanvas({
  progressRef,
  selectedId,
  onSelect,
  active,
}: {
  progressRef: RefObject<StoryProgress>
  selectedId: string | null
  onSelect: (id: string | null) => void
  active: boolean
}) {
  const quality = useQuality()
  const tabVisible = useDocumentVisible()
  const [lost, setLost] = useState(false)
  const supported = hasWebGL()

  if (!supported || lost) return <WebGLFallback />

  return (
    <Canvas
      className="h-full w-full"
      camera={{ position: [0.35, 0.72, 7.6], fov: 42, near: 0.1, far: 180 }}
      dpr={quality.dpr}
      frameloop={active && tabVisible ? "always" : "never"}
      gl={{
        antialias: quality.tier !== "low",
        alpha: false,
        stencil: false,
        powerPreference: "high-performance",
      }}
      performance={{ min: 0.5 }}
      onPointerMissed={() => onSelect(null)}
      onCreated={({ gl }) => {
        gl.setClearColor("#03040a")
        const onLost = (event: Event) => {
          event.preventDefault()
          setLost(true)
        }
        gl.domElement.addEventListener("webglcontextlost", onLost)
      }}
    >
      <Suspense fallback={null}>
        <GalaxyWorld
          progressRef={progressRef}
          selectedId={selectedId}
          onSelect={onSelect}
          quality={quality}
        />
      </Suspense>
    </Canvas>
  )
}
