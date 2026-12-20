import { SectionHeading } from "@/components/ui/Kicker"
import { MagneticButton } from "@/components/ui/MagneticButton"

export function ExplorationCta() {
  return (
    <section className="px-5 py-28 md:px-10">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-ice/15 px-6 py-16 md:px-12">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(141,115,255,0.35),transparent_36%),radial-gradient(circle_at_80%_70%,rgba(76,141,255,0.28),transparent_42%)]" />
        <div className="relative">
          <SectionHeading
            kicker="Continue"
            title="The observatory stays open."
            body="Steer the solar system, walk the deep-space catalog, or read the missions that actually went."
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <MagneticButton href="/solar-system">Explore Universe</MagneticButton>
            <MagneticButton href="/deep-space" variant="ghost">
              Deep space
            </MagneticButton>
            <MagneticButton href="/missions" variant="ghost">
              Mission archive
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  )
}
