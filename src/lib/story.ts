export type StoryProgress = {
  p: number
  warp: number
}

export const cameraKeys: {
  t: number
  pos: [number, number, number]
  look: [number, number, number]
}[] = [
  { t: 0, pos: [0.35, 0.72, 7.6], look: [0, 0.12, 0] },
  { t: 0.2, pos: [0.18, 0.28, 2.65], look: [0, 0.04, 0] },
  { t: 0.4, pos: [2.45, 0.82, 1.7], look: [0.45, 0.08, 0] },
  { t: 0.62, pos: [-0.35, 0.32, -1.7], look: [0.2, 0.15, -6.2] },
  { t: 0.84, pos: [0.15, 1.45, 9.4], look: [0, 0.18, 0] },
  { t: 1, pos: [0, 2.05, 12.2], look: [0, 0.28, -1.2] },
]

export const storyChapters = [
  {
    id: "star",
    kicker: "01  /  Star",
    title: "A sun is a sphere of plasma",
    body: "The star ahead is a living schematic, not a photograph. Real stars shine because nuclear fusion in the core releases energy that eventually escapes the surface.",
    enter: 0.14,
    holdStart: 0.18,
    holdEnd: 0.3,
    exit: 0.36,
  },
  {
    id: "worlds",
    kicker: "02  /  Worlds",
    title: "Gravity writes the orbits",
    body: "Planets fall around a star and keep missing it. Sizes and distances here are compressed so every world can share the frame. The measured values live in the solar system observatory.",
    enter: 0.34,
    holdStart: 0.38,
    holdEnd: 0.5,
    exit: 0.56,
  },
  {
    id: "nebula",
    kicker: "03  /  Nebula",
    title: "Stars begin in clouds of gas and dust",
    body: "In the densest pockets of a nebula, gravity gathers material until new stars ignite. These colors are a visual interpretation of that process, not a telescope plate.",
    enter: 0.54,
    holdStart: 0.58,
    holdEnd: 0.7,
    exit: 0.76,
  },
  {
    id: "deep",
    kicker: "04  /  Deep field",
    title: "The journey does not end at the edge of sight",
    body: "Beyond the solar system lie billions of galaxies. The next rooms of Cosmora open the planetary simulator, the mission archive, and the discoveries that redrew the map.",
    enter: 0.74,
    holdStart: 0.8,
    holdEnd: 1,
    exit: 1.02,
  },
] as const

export function chapterOpacity(
  progress: number,
  enter: number,
  holdStart: number,
  holdEnd: number,
  exit: number,
) {
  if (progress <= enter || progress >= exit) return 0
  if (progress < holdStart) return (progress - enter) / (holdStart - enter)
  if (progress > holdEnd) return 1 - (progress - holdEnd) / (exit - holdEnd)
  return 1
}

export function heroOpacity(progress: number) {
  if (progress <= 0.08) return 1
  if (progress >= 0.17) return 0
  return 1 - (progress - 0.08) / 0.09
}
