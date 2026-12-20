import type { Metadata } from "next"
import { Suspense } from "react"
import { DeepSpaceExperience } from "@/components/deep/DeepSpaceExperience"
import { SceneLoader } from "@/components/ui/SceneLoader"

export const metadata: Metadata = {
  title: "Deep Space",
  description:
    "Explore schematics of the Milky Way, Andromeda, the Orion Nebula, the M87 black hole, and the Pleiades.",
}

export default function DeepSpacePage() {
  return (
    <Suspense fallback={<div className="h-[100svh]"><SceneLoader label="Opening the deep field" /></div>}>
      <DeepSpaceExperience />
    </Suspense>
  )
}
