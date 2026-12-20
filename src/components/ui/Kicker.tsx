import type { ReactNode } from "react"

export function Kicker({ children }: { children: ReactNode }) {
  return <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-ice">{children}</p>
}

export function SectionHeading({
  kicker,
  title,
  body,
}: {
  kicker: string
  title: string
  body?: string
}) {
  return (
    <div className="max-w-3xl">
      <Kicker>{kicker}</Kicker>
      <h2 className="mt-4 font-display text-4xl leading-[1.02] text-paper md:text-6xl">{title}</h2>
      {body ? <p className="mt-5 max-w-2xl text-base leading-relaxed text-mist md:text-lg">{body}</p> : null}
    </div>
  )
}
