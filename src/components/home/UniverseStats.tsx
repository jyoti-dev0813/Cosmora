"use client"

import { motion } from "framer-motion"
import { universeStats } from "@/data/stats"
import { useInViewOnce } from "@/hooks/useOnScreen"
import { useReducedMotion } from "@/hooks/useReducedMotion"
import { SectionHeading } from "@/components/ui/Kicker"

export function UniverseStats() {
  const [ref, seen] = useInViewOnce<HTMLElement>(0.25)
  const reduced = useReducedMotion()

  return (
    <section ref={ref} className="border-y border-ice/10 bg-ink/40 px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          kicker="Universe statistics"
          title="A few numbers large enough to need care."
          body="These are scientific estimates, rounded for reading. They are not produced by the animation."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {universeStats.map((stat, index) => (
            <motion.article
              key={stat.id}
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={seen ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.6, delay: reduced ? 0 : index * 0.06 }}
              className="glass rounded-3xl p-6"
            >
              <p className="font-display text-4xl text-ice md:text-5xl">{stat.value}</p>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-stellar">{stat.unit}</p>
              <h3 className="mt-4 text-lg text-paper">{stat.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">{stat.note}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
