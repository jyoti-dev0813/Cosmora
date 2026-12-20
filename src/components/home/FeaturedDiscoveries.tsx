import Link from "next/link"
import { featuredDiscoveries } from "@/data/discoveries"
import { SectionHeading } from "@/components/ui/Kicker"

export function FeaturedDiscoveries() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 md:px-10">
      <SectionHeading
        kicker="Featured discoveries"
        title="Findings that changed the map."
        body="Short accounts of real results. The full archive explains the method, not just the headline."
      />
      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {featuredDiscoveries.map((item) => (
          <Link
            key={item.id}
            href={`/discoveries#${item.id}`}
            className="glass flex flex-col rounded-3xl p-6 transition-colors hover:border-ice/40"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-stellar">
              {item.year} / {item.topicLabel}
            </p>
            <h3 className="mt-4 font-display text-2xl leading-tight text-paper">{item.title}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-mist">{item.summary}</p>
            <span className="mt-6 text-sm text-ice">Read the explanation</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
