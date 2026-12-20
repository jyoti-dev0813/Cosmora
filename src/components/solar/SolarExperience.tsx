"use client"

import dynamic from "next/dynamic"
import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { Maximize, Minimize, Pause, Play, RotateCcw } from "lucide-react"
import { getSelectable, planets, sun } from "@/data/planets"
import { useOnScreen } from "@/hooks/useOnScreen"
import { useReducedMotion } from "@/hooks/useReducedMotion"
import { BodyPanel } from "@/components/ui/BodyPanel"
import { Kicker } from "@/components/ui/Kicker"
import { SceneLoader } from "@/components/ui/SceneLoader"
import { WebGLErrorBoundary } from "@/components/ui/WebGLErrorBoundary"

const SolarCanvas = dynamic(() => import("@/components/canvas/SolarCanvas"), {
  ssr: false,
  loading: () => <SceneLoader label="Aligning the ecliptic" />,
})

const catalog = [sun, ...planets]

export function SolarExperience() {
  const params = useSearchParams()
  const requested = params.get("planet")
  const reduced = useReducedMotion()
  const [shellRef, visible] = useOnScreen<HTMLElement>("80px")
  const [selectedId, setSelectedId] = useState<string | null>(
    requested && getSelectable(requested) ? requested : null,
  )
  const [speed, setSpeed] = useState(1)
  const [override, setOverride] = useState<"play" | "pause" | null>(null)
  const [resetToken, setResetToken] = useState(0)
  const [fullscreen, setFullscreen] = useState(false)
  const paused = override === "pause" || (override === null && reduced)
  const selected = getSelectable(selectedId)

  useEffect(() => {
    const onChange = () => setFullscreen(document.fullscreenElement === shellRef.current)
    document.addEventListener("fullscreenchange", onChange)
    return () => document.removeEventListener("fullscreenchange", onChange)
  }, [shellRef])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target
      if (target instanceof HTMLElement) {
        const tag = target.tagName
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable) return
      }
      if (event.key === " ") {
        event.preventDefault()
        setOverride(paused ? "play" : "pause")
      }
      if (event.key === "Escape") setSelectedId(null)
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault()
        const index = Math.max(0, catalog.findIndex((item) => item.id === selectedId))
        const next = event.key === "ArrowRight" ? index + 1 : index - 1
        const body = catalog[(next + catalog.length) % catalog.length]
        setSelectedId(body.id)
      }
      if (event.key === "-" || event.key === "_") setSpeed((value) => Math.max(0.25, Number((value - 0.25).toFixed(2))))
      if (event.key === "=" || event.key === "+") setSpeed((value) => Math.min(3, Number((value + 0.25).toFixed(2))))
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [paused, selectedId])

  async function toggleFullscreen() {
    const node = shellRef.current
    if (!node) return
    if (document.fullscreenElement) await document.exitFullscreen()
    else await node.requestFullscreen()
  }

  return (
    <section ref={shellRef} className="relative h-[100svh] bg-void">
      <div className="absolute inset-0">
        <WebGLErrorBoundary>
          <SolarCanvas
            selectedId={selectedId}
            onSelect={setSelectedId}
            paused={paused}
            speed={speed}
            resetToken={resetToken}
            active={visible}
          />
        </WebGLErrorBoundary>
      </div>
      <div className="pointer-events-none absolute inset-0">
        <header className="pointer-events-auto max-w-xl px-5 pt-20 md:px-8 md:pt-24">
          <Kicker>Solar system</Kicker>
          <h1 className="mt-2 font-display text-3xl text-paper lg:mt-3 lg:text-6xl">Eight worlds and a star</h1>
          <p className="mt-3 hidden text-sm leading-relaxed text-mist lg:block">
            Drag to orbit. Scroll or pinch to zoom. The clock is artistic: a year is not a year. Distances and sizes are
            compressed so the whole system fits. The panel keeps the measured values.
          </p>
        </header>
      </div>
      {selected ? (
        <aside className="absolute inset-x-3 bottom-40 z-20 max-h-[32svh] overflow-auto md:inset-x-auto md:right-5 md:bottom-36 md:w-[390px] md:max-h-[calc(100svh-11rem)]">
          <BodyPanel body={selected} onClose={() => setSelectedId(null)} />
        </aside>
      ) : null}
      <div className="absolute inset-x-3 bottom-3 z-20 md:inset-x-6 md:bottom-5">
        <div className="glass rounded-3xl p-3 md:p-4">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {catalog.map((body) => {
              const active = body.id === selectedId
              return (
                <button
                  key={body.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedId(active ? null : body.id)}
                  className={`shrink-0 rounded-full px-3 py-2 text-sm ${active ? "bg-ice text-void" : "border border-ice/20 text-paper"}`}
                >
                  {body.name}
                </button>
              )
            })}
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setOverride(paused ? "play" : "pause")}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-ice/25 px-4 text-sm text-ice"
              aria-pressed={paused}
            >
              {paused ? <Play size={16} /> : <Pause size={16} />}
              {paused ? "Play" : "Pause"}
            </button>
            <label className="flex min-w-48 flex-1 items-center gap-3 text-sm text-mist">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em]">Speed {speed.toFixed(2)}x</span>
              <input
                type="range"
                min={0.25}
                max={3}
                step={0.05}
                value={speed}
                aria-label="Simulation speed"
                onChange={(event) => setSpeed(Number(event.target.value))}
                className="w-full"
              />
            </label>
            <button
              type="button"
              onClick={() => {
                setSelectedId(null)
                setSpeed(1)
                setOverride(null)
                setResetToken((value) => value + 1)
              }}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-ice/25 px-4 text-sm text-paper"
            >
              <RotateCcw size={15} />
              Reset
            </button>
            <button
              type="button"
              onClick={() => void toggleFullscreen()}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-ice/25 px-4 text-sm text-paper"
            >
              {fullscreen ? <Minimize size={15} /> : <Maximize size={15} />}
              {fullscreen ? "Exit" : "Fullscreen"}
            </button>
          </div>
          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-mist">
            Arrows change world · Space pauses · Minus and plus change speed · Esc clears
          </p>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {selected ? `${selected.name} selected. ${selected.summary}` : "Overview of the solar system"}
        {paused ? " Animation paused." : " Animation running."}
      </p>
    </section>
  )
}
