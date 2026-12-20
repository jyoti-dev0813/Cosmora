import type { Metadata } from "next"
import { Suspense } from "react"
import { SolarExperience } from "@/components/solar/SolarExperience"
import { SceneLoader } from "@/components/ui/SceneLoader"

export const metadata: Metadata = {
  title: "Solar System",
  description:
    "An interactive schematic of the Sun and eight planets. Orbit, zoom, pause the clock, and read measured diameters, distances, and periods.",
}

export default function SolarSystemPage() {
  return (
    <Suspense fallback={<div className="h-[100svh]"><SceneLoader label="Aligning the ecliptic" /></div>}>
      <SolarExperience />
    </Suspense>
  )
}
