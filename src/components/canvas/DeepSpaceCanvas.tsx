"use client"

import { Suspense, useState } from "react"
import { Canvas } from "@react-three/fiber"
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing"
import type { DeepObject } from "@/data/deepSpace"
import { hasWebGL } from "@/lib/webgl"
import { useDocumentVisible } from "@/hooks/useOnScreen"
import { useQuality } from "@/hooks/useQuality"
import { WebGLFallback } from "@/components/ui/WebGLFallback"
import { DeepWorld } from "@/components/canvas/deep/DeepWorld"

export default function DeepSpaceCanvas({
  object,
  onSelect,
  active,
}: {
  object: DeepObject
  onSelect: (id: string) => void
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
      camera={{ position: object.camera, fov: 42, near: 0.1, far: 180 }}
      dpr={quality.dpr}
      frameloop={active && tabVisible ? "always" : "never"}
      gl={{
        antialias: quality.tier !== "low",
        alpha: false,
        stencil: false,
        powerPreference: "high-performance",
      }}
      onPointerMissed={() => undefined}
      onCreated={({ gl }) => {
        gl.setClearColor("#03040a")
        gl.domElement.addEventListener("webglcontextlost", (event) => {
          event.preventDefault()
          setLost(true)
        })
      }}
    >
      <Suspense fallback={null}>
        <DeepWorld object={object} onSelect={onSelect} quality={quality} />
        {quality.bloom ? (
          <EffectComposer multisampling={0} enableNormalPass={false}>
            <Bloom intensity={0.5} luminanceThreshold={0.55} luminanceSmoothing={0.3} mipmapBlur />
            <Vignette eskil={false} offset={0.18} darkness={0.75} />
          </EffectComposer>
        ) : null}
      </Suspense>
    </Canvas>
  )
}
