"use client"

import { useEffect, type ReactNode } from "react"
import { ReactLenis, useLenis } from "lenis/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useReducedMotion } from "@/hooks/useReducedMotion"
import { CustomCursor } from "@/components/layout/CustomCursor"
import { ScrollProgress } from "@/components/layout/ScrollProgress"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

function ScrollTriggerBridge() {
  useLenis(() => {
    ScrollTrigger.update()
  })

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener("load", refresh)
    const timeout = window.setTimeout(refresh, 500)
    return () => {
      window.removeEventListener("load", refresh)
      window.clearTimeout(timeout)
    }
  }, [])

  return null
}

export function AppProviders({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion()

  return (
    <ReactLenis
      root
      options={{
        autoRaf: true,
        duration: reduced ? 0 : 1.08,
        smoothWheel: !reduced,
        lerp: reduced ? 1 : 0.085,
        syncTouch: false,
        anchors: true,
      }}
    >
      <ScrollTriggerBridge />
      <CustomCursor />
      <ScrollProgress />
      {children}
    </ReactLenis>
  )
}
