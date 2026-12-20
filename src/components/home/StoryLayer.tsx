"use client"

import { forwardRef, useImperativeHandle, useRef, useState } from "react"
import { ArrowDown } from "lucide-react"
import { heroPlanets, sun, getSelectable } from "@/data/planets"
import { chapterOpacity, heroOpacity, storyChapters } from "@/lib/story"
import { BodyPanel } from "@/components/ui/BodyPanel"
import { Kicker } from "@/components/ui/Kicker"
import { MagneticButton } from "@/components/ui/MagneticButton"

const targets = [sun, ...heroPlanets]

export type StoryLayerHandle = {
  setProgress: (progress: number) => void
}

export const StoryLayer = forwardRef<
  StoryLayerHandle,
  {
    selectedId: string | null
    onSelect: (id: string | null) => void
    onBegin: () => void
  }
>(function StoryLayer({ selectedId, onSelect, onBegin }, ref) {
  const heroRef = useRef<HTMLDivElement>(null)
  const chapters = useRef<Array<HTMLElement | null>>([])
  const dots = useRef<Array<HTMLSpanElement | null>>([])
  const [announcement, setAnnouncement] = useState("Galaxy overview")
  const selected = getSelectable(selectedId)

  useImperativeHandle(ref, () => ({
    setProgress(progress: number) {
      const fade = heroOpacity(progress)
      if (heroRef.current) {
        heroRef.current.style.opacity = String(fade)
        heroRef.current.style.visibility = fade < 0.04 ? "hidden" : "visible"
      }
      storyChapters.forEach((chapter, index) => {
        const element = chapters.current[index]
        if (!element) return
        const opacity = chapterOpacity(progress, chapter.enter, chapter.holdStart, chapter.holdEnd, chapter.exit)
        element.style.opacity = String(opacity)
        element.style.visibility = opacity < 0.04 ? "hidden" : "visible"
        element.style.pointerEvents = opacity > 0.45 ? "auto" : "none"
        element.setAttribute("aria-hidden", opacity < 0.2 ? "true" : "false")
        const dot = dots.current[index]
        if (dot) dot.style.background = opacity > 0.45 ? "#9be7ff" : "transparent"
      })
    },
  }))

  return (
    <div className="pointer-events-none absolute inset-0 z-10">
      <div ref={heroRef} className="absolute inset-0">
        <div className="pointer-events-auto absolute top-20 right-4 left-4 md:top-24 md:right-8 md:left-auto md:w-44">
          <div className="flex gap-2 overflow-x-auto md:flex-col md:overflow-visible">
            {targets.map((body) => {
              const active = selectedId === body.id
              return (
                <button
                  key={body.id}
                  type="button"
                  onClick={() => {
                    const next = active ? null : body.id
                    onSelect(next)
                    setAnnouncement(next ? `${body.name} selected` : "Selection cleared")
                  }}
                  className={`shrink-0 rounded-full border px-4 py-2 text-left text-sm ${
                    active ? "border-ice bg-ice text-void" : "border-ice/25 bg-ink/50 text-paper"
                  }`}
                  aria-pressed={active}
                >
                  {body.name}
                </button>
              )
            })}
          </div>
        </div>
        <div className="pointer-events-auto absolute right-0 bottom-0 left-0 px-5 pb-14 md:px-10 md:pb-16 md:pr-56">
          <div className="max-w-4xl">
            <Kicker>Cosmora / deep sky observatory</Kicker>
            <h1 className="mt-4 font-display text-[clamp(2.7rem,7vw,6.4rem)] leading-[0.9] text-paper">
              <span className="sr-only">THE UNIVERSE IS YOURS TO EXPLORE.</span>
              <span aria-hidden>
                THE UNIVERSE
                <br />
                IS YOURS TO
                <br />
                EXPLORE.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-mist md:text-lg">
              Travel beyond the familiar and discover the mysteries of the cosmos.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <MagneticButton href="/solar-system">Explore Universe</MagneticButton>
              <MagneticButton variant="ghost" onClick={onBegin}>
                Begin Journey
              </MagneticButton>
            </div>
          </div>
          {selected ? (
            <div className="mt-6 max-h-[34svh] max-w-xl overflow-auto">
              <BodyPanel
                body={selected}
                onClose={() => onSelect(null)}
                href={selected.id === "sun" ? "/solar-system?planet=sun" : `/solar-system?planet=${selected.id}`}
              />
            </div>
          ) : null}
        </div>
      </div>

      {storyChapters.map((chapter, index) => (
        <article
          key={chapter.id}
          ref={(node) => {
            chapters.current[index] = node
          }}
          className="absolute bottom-16 left-5 max-w-xl opacity-0 md:bottom-24 md:left-10"
          aria-hidden="true"
        >
          <Kicker>{chapter.kicker}</Kicker>
          <h2 className="mt-3 font-display text-4xl leading-none text-paper md:text-6xl">{chapter.title}</h2>
          <p className="mt-4 text-sm leading-relaxed text-mist md:text-base">{chapter.body}</p>
          {chapter.id === "deep" ? (
            <div className="mt-6 flex flex-wrap gap-3">
              <MagneticButton href="/solar-system">Enter the solar system</MagneticButton>
              <MagneticButton href="/deep-space" variant="ghost">
                Open deep space
              </MagneticButton>
            </div>
          ) : null}
        </article>
      ))}

      <div className="absolute top-1/2 right-4 hidden -translate-y-1/2 flex-col gap-3 md:flex" aria-hidden>
        {storyChapters.map((chapter, index) => (
          <span
            key={chapter.id}
            ref={(node) => {
              dots.current[index] = node
            }}
            className="h-2 w-2 rounded-full border border-ice"
          />
        ))}
      </div>
      <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-mist">
        <ArrowDown size={12} />
        Scroll to fly
      </div>
      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>
    </div>
  )
})
