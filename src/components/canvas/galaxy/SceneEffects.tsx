"use client"

import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { Bloom, DepthOfField, EffectComposer, LensDistortion, Vignette } from "@react-three/postprocessing"
import type { DepthOfFieldEffect, LensDistortionEffect } from "postprocessing"
import type { RefObject } from "react"
import type { Quality } from "@/lib/quality"
import type { StoryProgress } from "@/lib/story"

function smoothBand(value: number, enter: number, exit: number) {
  const fadeIn = THREE_clamp((value - enter) / 0.08)
  const fadeOut = THREE_clamp((exit - value) / 0.08)
  return Math.min(fadeIn, fadeOut)
}

function THREE_clamp(value: number) {
  return Math.min(1, Math.max(0, value))
}

export function SceneEffects({
  quality,
  progressRef,
}: {
  quality: Quality
  progressRef: RefObject<StoryProgress>
}) {
  const lens = useRef<LensDistortionEffect>(null)
  const dof = useRef<DepthOfFieldEffect>(null)

  useFrame(() => {
    const progress = progressRef.current
    if (!progress) return
    if (lens.current) {
      const nebula = smoothBand(progress.p, 0.52, 0.78)
      const amount = Math.min(0.38, 0.035 + progress.warp * 0.62 + nebula * 0.16)
      lens.current.distortion.set(amount, amount)
      progress.warp *= 0.9
    } else {
      progress.warp *= 0.9
    }
    if (dof.current) dof.current.bokehScale = progress.p < 0.16 ? 1.8 : 0
  })

  if (!quality.bloom) return null

  return (
    <EffectComposer multisampling={0} enableNormalPass={false}>
      <Bloom intensity={0.42} luminanceThreshold={0.68} luminanceSmoothing={0.25} mipmapBlur />
      {quality.dof ? (
        <DepthOfField
          ref={dof}
          focusDistance={7.5}
          focusRange={4.2}
          bokehScale={1.8}
          target={[0, 0.1, 0]}
          resolutionScale={0.55}
        />
      ) : null}
      {quality.distortion ? <LensDistortion ref={lens} distortion={[0.035, 0.035]} /> : null}
      <Vignette eskil={false} offset={0.16} darkness={0.8} />
    </EffectComposer>
  )
}
