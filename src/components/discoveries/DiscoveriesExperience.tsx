"use client"

import { useMemo, useState } from "react"
import { discoveries, topicFilters, type DiscoveryTopic } from "@/data/discoveries"
import { Kicker } from "@/components/ui/Kicker"

export function DiscoveriesExperience() {
  const [topic, setTopic] = useState<"all" | DiscoveryTopic>("all")
  const visible = useMemo(
    () => discoveries.filter((item) => topic === "all" || item.topic === topic),
    [topic],
  )

  return (
    <div className="mx-auto max-w-6xl px-5 pt-32 pb-24 md:px-10">
      <Kicker>Discoveries</Kicker>
      <h1 className="mt-3 max-w-3xl font-display text-4xl text-paper md:text-6xl">What the instruments found.</h1>
      <p className="mt-5 max-w-2xl text-base leading-relaxed text-mist">
        These notes are a starting point, condensed from published mission results. They are not a substitute for the papers.
      </p>
      <div className="mt-8 flex gap-2 overflow-x-auto" role="tablist" aria-label="Filter discoveries">
        {topicFilters.map((filter) => {
          const active = topic === filter.id
          return (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTopic(filter.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm ${active ? "bg-ice text-void" : "border border-ice/20 text-paper"}`}
            >
              {filter.label}
            </button>
          )
        })}
      </div>
      <div className="mt-10 grid gap-5">
        {visible.map((item) => (
          <article key={item.id} id={item.id} className="glass scroll-mt-28 rounded-3xl p-6 md:p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-stellar">
              {item.year} / {item.topicLabel}
            </p>
            <h2 className="mt-3 font-display text-3xl text-paper">{item.title}</h2>
            <p className="mt-4 text-lg text-paper">{item.summary}</p>
            <p className="mt-4 text-sm leading-relaxed text-mist">{item.explanation}</p>
            <p className="mt-4 border-l border-ice/40 pl-4 text-sm leading-relaxed text-paper">{item.why}</p>
          </article>
        ))}
      </div>
    </div>
  )
}
