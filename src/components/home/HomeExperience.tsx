"use client"

import dynamic from "next/dynamic"
import { useEffect, useRef } from "react"
import { useState } from "react"
import { useLenis } from "lenis/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { storyChapters, type StoryProgress } from "@/lib/story"
import { useOnScreen } from "@/hooks/useOnScreen"
import { useReducedMotion } from "@/hooks/useReducedMotion"
import { SceneLoader } from "@/components/ui/SceneLoader"
import { WebGLErrorBoundary } from "@/components/ui/WebGLErrorBoundary"
import { WebGLFallback } from "@/components/ui/WebGLFallback"
import { Kicker } from "@/components/ui/Kicker"
import { StoryLayer, type StoryLayerHandle } from "@/components/home/StoryLayer"
import { FeaturedObjects } from "@/components/home/FeaturedObjects"
import { UniverseStats } from "@/components/home/UniverseStats"
import { FeaturedDiscoveries } from "@/components/home/FeaturedDiscoveries"
import { ExplorationCta } from "@/components/home/ExplorationCta"

const GalaxyCanvas = dynamic(() => import("@/components/canvas/GalaxyCanvas"), {
  ssr: false,
  loading: () => <SceneLoader label="Calibrating telescope" align="bottom" />,
})

export function HomeExperience() {
  const reduced = useReducedMotion()
  const lenis = useLenis()
  const [storyRef, visible] = useOnScreen<HTMLElement>("200px")
  const layerRef = useRef<StoryLayerHandle>(null)
  const progressRef = useRef<StoryProgress>({ p: 0, warp: 0 })
  const [selectedId, setSelectedId] = useState<string | null>(null)

  useEffect(() => {
    if (reduced) return
    const node = storyRef.current
    if (!node) return
    gsap.registerPlugin(ScrollTrigger)
    const proxy = { p: 0 }
    let last = 0
    const tween = gsap.to(proxy, {
      p: 1,
      ease: "none",
      scrollTrigger: {
        trigger: node,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.65,
        invalidateOnRefresh: true,
      },
      onUpdate: () => {
        const next = proxy.p
        progressRef.current.warp = Math.min(1, progressRef.current.warp * 0.55 + Math.abs(next - last) * 24)
        last = next
        progressRef.current.p = next
        layerRef.current?.setProgress(next)
      },
    })
    const refresh = () => ScrollTrigger.refresh()
    const timeout = window.setTimeout(refresh, 450)
    return () => {
      window.clearTimeout(timeout)
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [reduced, storyRef])

  function beginJourney() {
    if (reduced) {
      document.getElementById("journey-chapters")?.scrollIntoView({ behavior: "smooth", block: "start" })
      return
    }
    const node = storyRef.current
    if (!node) return
    const top = window.scrollY + node.getBoundingClientRect().top + window.innerHeight * 0.95
    if (lenis) lenis.scrollTo(top, { duration: 1.35 })
    else window.scrollTo({ top, behavior: "smooth" })
  }

  return (
    <>
      <section
        ref={storyRef}
        className={reduced ? "relative h-[100svh]" : "relative h-[430vh] md:h-[560vh]"}
        aria-label="Interactive galaxy"
      >
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          <div className="absolute inset-0">
            <WebGLErrorBoundary fallback={<WebGLFallback />}>
              <GalaxyCanvas
                progressRef={progressRef}
                selectedId={selectedId}
                onSelect={setSelectedId}
                active={visible}
              />
            </WebGLErrorBoundary>
          </div>
          <StoryLayer ref={layerRef} selectedId={selectedId} onSelect={setSelectedId} onBegin={beginJourney} />
        </div>
      </section>
      {reduced ? (
        <section id="journey-chapters" className="mx-auto grid max-w-4xl gap-12 px-5 py-24">
          {storyChapters.map((chapter) => (
            <article key={chapter.id}>
              <Kicker>{chapter.kicker}</Kicker>
              <h2 className="mt-3 font-display text-4xl text-paper">{chapter.title}</h2>
              <p className="mt-4 text-mist">{chapter.body}</p>
            </article>
          ))}
        </section>
      ) : null}
      <FeaturedObjects />
      <UniverseStats />
      <FeaturedDiscoveries />
      <ExplorationCta />
    </>
  )
}
