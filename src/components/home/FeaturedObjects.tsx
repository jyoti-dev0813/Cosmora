"use client"

import dynamic from "next/dynamic"
import { useState } from "react"
import Link from "next/link"
import { featuredObjects } from "@/data/stats"
import { Frame } from "@/components/ui/Frame"
import { SceneLoader } from "@/components/ui/SceneLoader"
import { SectionHeading } from "@/components/ui/Kicker"
import { WebGLErrorBoundary } from "@/components/ui/WebGLErrorBoundary"

const ObjectStage = dynamic(() => import("@/components/canvas/ObjectStage"), {
  ssr: false,
  loading: () => <SceneLoader label="Focusing" />,
})

export function FeaturedObjects() {
  const [active, setActive] = useState(featuredObjects[0].id)
  const current = featuredObjects.find((item) => item.id === active) ?? featuredObjects[0]

  return (
    <section className="mx-auto max-w-7xl px-5 py-24 md:px-10">
      <SectionHeading
        kicker="Featured objects"
        title="Choose a body and turn it over."
        body="Each preview is a live schematic. Open the observatory when you want the measured record beside it."
      />
      <div className="mt-12 grid gap-6 lg:grid-cols-12">
        <div className="grid gap-3 lg:col-span-5">
          {featuredObjects.map((item) => {
            const selected = item.id === active
            return (
              <div
                key={item.id}
                className={`rounded-2xl border px-4 py-4 ${selected ? "border-ice bg-ice/10" : "border-ice/15"}`}
              >
                <button type="button" className="w-full text-left" onClick={() => setActive(item.id)} aria-pressed={selected}>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-stellar">{item.meta}</p>
                  <h3 className="mt-1 font-display text-2xl text-paper">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{item.copy}</p>
                </button>
                <Link href={item.href} className="mt-3 inline-flex text-sm text-ice">
                  Study this object
                </Link>
              </div>
            )
          })}
        </div>
        <Frame className="min-h-[420px] overflow-hidden lg:col-span-7">
          <div className="absolute inset-0">
            <WebGLErrorBoundary>
              <ObjectStage id={current.stage} />
            </WebGLErrorBoundary>
          </div>
          <p className="pointer-events-none absolute bottom-5 left-5 font-mono text-[10px] uppercase tracking-[0.22em] text-ice">
            Live schematic / {current.title}
          </p>
        </Frame>
      </div>
    </section>
  )
}
