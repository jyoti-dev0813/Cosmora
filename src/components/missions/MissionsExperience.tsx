"use client"

import dynamic from "next/dynamic"
import { useState } from "react"
import { missions } from "@/data/missions"
import { Frame } from "@/components/ui/Frame"
import { Kicker } from "@/components/ui/Kicker"
import { SceneLoader } from "@/components/ui/SceneLoader"
import { WebGLErrorBoundary } from "@/components/ui/WebGLErrorBoundary"

const CraftCanvas = dynamic(() => import("@/components/canvas/CraftCanvas"), {
  ssr: false,
  loading: () => <SceneLoader label="Drafting schematic" />,
})

export function MissionsExperience() {
  const [id, setId] = useState(missions[0].id)
  const mission = missions.find((item) => item.id === id) ?? missions[0]

  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-5 pt-32 pb-24 md:px-10 lg:grid-cols-[280px_1fr]">
      <div>
        <Kicker>Missions</Kicker>
        <h1 className="mt-3 font-display text-4xl text-paper md:text-5xl">The craft that went.</h1>
        <p className="mt-4 text-sm leading-relaxed text-mist">
          A short archive of real expeditions. The model beside each record is a stylized schematic, not a scale replica.
        </p>
        <ol className="mt-8 grid gap-2">
          {missions.map((item) => {
            const active = item.id === mission.id
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => setId(item.id)}
                  aria-pressed={active}
                  className={`w-full rounded-2xl border px-4 py-3 text-left ${active ? "border-ice bg-ice/10" : "border-ice/15"}`}
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-stellar">{item.year}</span>
                  <span className="mt-1 block text-paper">{item.name}</span>
                </button>
              </li>
            )
          })}
        </ol>
      </div>
      <article>
        <Frame className="overflow-hidden">
          <div className="h-[320px] bg-ink">
            <WebGLErrorBoundary>
              <CraftCanvas type={mission.craft} />
            </WebGLErrorBoundary>
          </div>
          <div className="p-6 md:p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ice">
              {mission.agency} / {mission.craftLabel}
            </p>
            <h2 className="mt-3 font-display text-4xl text-paper">{mission.name}</h2>
            <p className="mt-4 text-lg text-paper">{mission.summary}</p>
            <p className="mt-3 text-sm leading-relaxed text-mist">{mission.profile}</p>
            <h3 className="mt-8 font-display text-2xl text-paper">Objectives</h3>
            <ul className="mt-3 grid gap-2 text-sm text-mist">
              {mission.objectives.map((objective) => (
                <li key={objective} className="border-l border-violet/50 pl-3">
                  {objective}
                </li>
              ))}
            </ul>
            <h3 className="mt-8 font-display text-2xl text-paper">Timeline</h3>
            <ol className="mt-4 grid gap-4">
              {mission.timeline.map((event) => (
                <li key={`${event.year}-${event.event}`} className="grid gap-1 border-t border-ice/15 pt-4 sm:grid-cols-[8rem_1fr]">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-stellar">{event.year}</span>
                  <span className="text-sm leading-relaxed text-paper">{event.event}</span>
                </li>
              ))}
            </ol>
          </div>
        </Frame>
      </article>
    </div>
  )
}
