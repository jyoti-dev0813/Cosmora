import type { Metadata } from "next"
import { MissionsExperience } from "@/components/missions/MissionsExperience"

export const metadata: Metadata = {
  title: "Missions",
  description:
    "Profiles, objectives, and timelines for Apollo 11, Voyager, Hubble, Cassini, Perseverance, New Horizons, JWST, and Artemis.",
}

export default function MissionsPage() {
  return <MissionsExperience />
}
