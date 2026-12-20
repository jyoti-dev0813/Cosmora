import type { Metadata } from "next"
import { DiscoveriesExperience } from "@/components/discoveries/DiscoveriesExperience"

export const metadata: Metadata = {
  title: "Discoveries",
  description:
    "Plain-language explanations of black-hole images, exoplanets, deep fields, gravitational waves, and water in the solar system.",
}

export default function DiscoveriesPage() {
  return <DiscoveriesExperience />
}
