import type { Metadata } from "next"
import { Kicker } from "@/components/ui/Kicker"
import { site } from "@/data/navigation"

export const metadata: Metadata = {
  title: "About",
  description:
    "The vision, philosophy, and educational purpose of COSMORA, an immersive space exploration experience by SHIVONIX.",
}

const principles = [
  {
    title: "Wonder, with the labels left on",
    body: "A cinematic sky is allowed to be beautiful. It is not allowed to pretend a compressed diagram is a photograph, or that an artistic clock is an ephemeris.",
  },
  {
    title: "Scale is the lesson",
    body: "The solar system cannot be drawn to scale and still show every planet. Cosmora says so on the screen, then gives the diameters, distances, and periods beside the picture.",
  },
  {
    title: "The archive is part of the journey",
    body: "Missions and discoveries are not decoration under the WebGL. They are the reason the pictures exist: instruments, people, and measurements.",
  },
]

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 pt-32 pb-24 md:px-10">
      <Kicker>About Cosmora</Kicker>
      <h1 className="mt-4 font-display text-4xl leading-[1.02] text-paper md:text-7xl">
        A browser observatory for people who want the universe to feel large and still be true.
      </h1>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {principles.map((item) => (
          <article key={item.title} className="glass rounded-3xl p-6">
            <h2 className="font-display text-2xl text-paper">{item.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-mist">{item.body}</p>
          </article>
        ))}
      </div>
      <section className="mt-16 max-w-3xl">
        <h2 className="font-display text-3xl text-paper">Vision</h2>
        <p className="mt-4 text-base leading-relaxed text-mist">
          Cosmora is a portfolio piece for SHIVONIX and a place to practice looking outward. The home sky is a real-time
          galaxy you can fly through. The solar system is a simulator you can pause. Deep space is a catalog of objects
          that are otherwise only numbers. None of it replaces a telescope or a paper. It is an invitation to go read the
          real ones.
        </p>
        <h2 className="mt-10 font-display text-3xl text-paper">Exploration philosophy</h2>
        <p className="mt-4 text-base leading-relaxed text-mist">
          Exploration here means two motions at once: moving through a scene, and refusing to let the scene outrun the
          science. Orbits are simplified circles. Planet textures are procedural, generated in shaders, not satellite
          maps. Spacecraft are schematics. Where a fact is still debated, the writing says so.
        </p>
        <h2 className="mt-10 font-display text-3xl text-paper">Educational purpose</h2>
        <p className="mt-4 text-base leading-relaxed text-mist">
          The site is for learning the shape of the subject: what a gas giant is, why a black-hole image is a shadow,
          which missions actually flew, and why eight planets is a definition rather than a slight. It is built to be
          usable with a keyboard, readable without the 3D view, and lighter on a phone than on a desktop.
        </p>
        <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.22em] text-stellar">{site.credit}</p>
      </section>
    </div>
  )
}
