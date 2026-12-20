"use client"

import { Suspense, useState } from "react"
import { Canvas } from "@react-three/fiber"
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing"
import { hasWebGL } from "@/lib/webgl"
import { useDocumentVisible } from "@/hooks/useOnScreen"
import { useQuality } from "@/hooks/useQuality"
import { WebGLFallback } from "@/components/ui/WebGLFallback"
import { SolarWorld } from "@/components/canvas/solar/SolarWorld"

function SolarEffects({ bloom }: { bloom: boolean }) {
  if (!bloom) return null
  return (
    <EffectComposer multisampling={0} enableNormalPass={false}>
      <Bloom intensity={0.38} luminanceThreshold={0.72} luminanceSmoothing={0.24} mipmapBlur />
      <Vignette eskil={false} offset={0.2} darkness={0.72} />
    </EffectComposer>
  )
}

export default function SolarCanvas({
  selectedId,
  onSelect,
  paused,
  speed,
  resetToken,
  active,
}: {
  selectedId: string | null
  onSelect: (id: string | null) => void
  paused: boolean
  speed: number
  resetToken: number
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
      camera={{ position: [0, 6.2, 11.5], fov: 42, near: 0.1, far: 180 }}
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
        gl.domElement.addEventListener("webglcontextlost", (event) => {
          event.preventDefault()
          setLost(true)
        })
      }}
    >
      <Suspense fallback={null}>
        <SolarWorld
          selectedId={selectedId}
          onSelect={onSelect}
          paused={paused}
          speed={speed}
          quality={quality}
          resetToken={resetToken}
        />
        <SolarEffects bloom={quality.bloom} />
      </Suspense>
    </Canvas>
  )
}
