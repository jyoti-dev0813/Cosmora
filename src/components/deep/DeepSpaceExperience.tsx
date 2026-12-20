"use client"

import dynamic from "next/dynamic"
import { useState } from "react"
import { useSearchParams } from "next/navigation"
import { deepObjects, getDeepObject } from "@/data/deepSpace"
import { useOnScreen } from "@/hooks/useOnScreen"
import { Frame } from "@/components/ui/Frame"
import { Kicker } from "@/components/ui/Kicker"
import { SceneLoader } from "@/components/ui/SceneLoader"
import { WebGLErrorBoundary } from "@/components/ui/WebGLErrorBoundary"

const DeepSpaceCanvas = dynamic(() => import("@/components/canvas/DeepSpaceCanvas"), {
  ssr: false,
  loading: () => <SceneLoader label="Opening the deep field" />,
})

export function DeepSpaceExperience() {
  const params = useSearchParams()
  const [shellRef, visible] = useOnScreen<HTMLElement>("80px")
  const [objectId, setObjectId] = useState(getDeepObject(params.get("object")).id)
  const object = getDeepObject(objectId)

  return (
    <section ref={shellRef} className="relative min-h-[100svh] bg-void">
      <div className="relative h-[100svh]">
        <div className="absolute inset-0">
          <WebGLErrorBoundary>
            <DeepSpaceCanvas object={object} onSelect={setObjectId} active={visible} />
          </WebGLErrorBoundary>
        </div>
        <div className="pointer-events-none absolute inset-0">
          <header className="pointer-events-auto max-w-xl px-5 pt-20 md:px-8 md:pt-24">
            <Kicker>Deep space</Kicker>
            <h1 className="mt-2 font-display text-3xl text-paper lg:mt-3 lg:text-6xl">Beyond the last planet</h1>
            <p className="mt-3 hidden text-sm leading-relaxed text-mist lg:block">
              Galaxies, a stellar nursery, a black hole, and a star cluster. Drag to look around. Choose an object to
              fly the camera there. Every model is a schematic, not a photograph.
            </p>
          </header>
        </div>
        <div className="absolute inset-x-3 bottom-3 z-20 flex flex-col gap-3 md:inset-x-auto md:right-5 md:bottom-5 md:w-[400px]">
          <div className="flex gap-2 overflow-x-auto md:flex-wrap">
            {deepObjects.map((item) => {
              const active = item.id === objectId
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setObjectId(item.id)}
                  className={`shrink-0 rounded-full px-3 py-2 text-sm ${active ? "bg-ice text-void" : "border border-ice/25 bg-ink/70 text-paper"}`}
                >
                  {item.name}
                </button>
              )
            })}
          </div>
          <Frame className="max-h-[26svh] overflow-auto p-4 lg:max-h-[46svh] lg:p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-stellar">{object.kind.replace("-", " ")}</p>
            <h2 className="mt-2 font-display text-2xl text-paper lg:text-3xl">{object.name}</h2>
            <p className="mt-2 text-sm text-ice">{object.distance}</p>
            <p className="mt-3 text-sm leading-relaxed text-paper">{object.summary}</p>
            <p className="mt-3 text-sm leading-relaxed text-mist">{object.description}</p>
            <ul className="mt-4 grid gap-2 text-sm text-mist">
              {object.facts.map((fact) => (
                <li key={fact} className="border-l border-violet/50 pl-3">
                  {fact}
                </li>
              ))}
            </ul>
          </Frame>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {object.name}. {object.summary}
      </p>
    </section>
  )
}
