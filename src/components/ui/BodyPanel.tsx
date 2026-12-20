"use client"

import Link from "next/link"
import { X } from "lucide-react"
import type { SelectableBody } from "@/data/planets"
import { Frame } from "@/components/ui/Frame"

const rows = [
  ["Diameter", "diameter"],
  ["Distance from the Sun", "distance"],
  ["Orbital period", "period"],
] as const

export function BodyPanel({
  body,
  onClose,
  href,
}: {
  body: SelectableBody
  onClose?: () => void
  href?: string
}) {
  return (
    <Frame className="max-h-full overflow-auto p-5 md:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-stellar">{body.classification}</p>
          <h2 className="mt-2 font-display text-3xl text-paper">{body.name}</h2>
        </div>
        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ice/25 text-ice"
            aria-label={`Close ${body.name} details`}
          >
            <X size={16} />
          </button>
        ) : null}
      </div>
      <p className="mt-4 text-sm leading-relaxed text-paper/90">{body.summary}</p>
      <p className="mt-3 text-sm leading-relaxed text-mist">{body.description}</p>
      <dl className="mt-5 grid gap-3">
        {rows.map(([label, key]) => (
          <div key={key} className="grid grid-cols-[9.5rem_1fr] gap-3 border-t border-ice/15 pt-3">
            <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-ice/80">{label}</dt>
            <dd className="text-sm text-paper">{body[key]}</dd>
          </div>
        ))}
      </dl>
      <ul className="mt-5 grid gap-2 text-sm leading-relaxed text-mist">
        {body.facts.map((fact) => (
          <li key={fact} className="pl-3 border-l border-violet/50">
            {fact}
          </li>
        ))}
      </ul>
      <p className="mt-5 text-xs leading-relaxed text-mist">
        The 3D view compresses distance and size so every world stays in frame. The measurements above are the real ones. Orbits are drawn as circles, with each planet’s actual tilt relative to Earth’s orbit.
      </p>
      {href ? (
        <Link href={href} className="mt-5 inline-flex text-sm text-ice underline-offset-4 hover:underline">
          Open this world in the solar system
        </Link>
      ) : null}
    </Frame>
  )
}
