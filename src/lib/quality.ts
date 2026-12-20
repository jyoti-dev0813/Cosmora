export type Tier = "high" | "medium" | "low"

export type Quality = {
  tier: Tier
  dpr: number
  stars: number
  bloom: boolean
  dof: boolean
  distortion: boolean
  segments: number
  nebulaPlanes: number
  asteroids: number
  reduced: boolean
}

export const mediumQuality: Quality = {
  tier: "medium",
  dpr: 1.25,
  stars: 3200,
  bloom: true,
  dof: false,
  distortion: false,
  segments: 40,
  nebulaPlanes: 2,
  asteroids: 48,
  reduced: false,
}

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

export function detectQuality(): Quality {
  const reduced = reducedMotion()
  const narrow = window.matchMedia("(max-width: 760px)").matches
  const tablet = window.matchMedia("(max-width: 1100px)").matches
  const cores = navigator.hardwareConcurrency || 8
  const memory =
    (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8

  let tier: Tier = "high"
  if (narrow || reduced || cores <= 4 || memory <= 4) tier = "low"
  else if (tablet || cores <= 6) tier = "medium"

  if (tier === "low") {
    return {
      tier,
      dpr: 1,
      stars: 1200,
      bloom: false,
      dof: false,
      distortion: false,
      segments: 24,
      nebulaPlanes: 1,
      asteroids: 0,
      reduced,
    }
  }

  if (tier === "medium") {
    return {
      tier,
      dpr: 1.25,
      stars: 3200,
      bloom: true,
      dof: false,
      distortion: false,
      segments: 40,
      nebulaPlanes: 2,
      asteroids: 48,
      reduced,
    }
  }

  return {
    tier,
    dpr: 1.5,
    stars: 7000,
    bloom: true,
    dof: !reduced,
    distortion: !reduced,
    segments: 64,
    nebulaPlanes: 3,
    asteroids: 110,
    reduced,
  }
}

let cachedKey = ""
let cachedQuality: Quality = mediumQuality

export function getQualitySnapshot(): Quality {
  const next = detectQuality()
  const key = JSON.stringify(next)
  if (key !== cachedKey) {
    cachedKey = key
    cachedQuality = next
  }
  return cachedQuality
}

export function subscribeQuality(onStoreChange: () => void) {
  const queries = [
    window.matchMedia("(prefers-reduced-motion: reduce)"),
    window.matchMedia("(max-width: 760px)"),
    window.matchMedia("(max-width: 1100px)"),
  ]
  const notify = () => onStoreChange()
  queries.forEach((query) => query.addEventListener("change", notify))
  window.addEventListener("resize", notify)
  return () => {
    queries.forEach((query) => query.removeEventListener("change", notify))
    window.removeEventListener("resize", notify)
  }
}
