export type ShaderKind = "rocky" | "earth" | "veil" | "gas" | "ice"

export type CelestialBody = {
  id: string
  name: string
  classification: string
  summary: string
  description: string
  diameter: string
  distance: string
  period: string
  facts: string[]
  shader: ShaderKind
  colors: [string, string, string]
  atmosphere: { color: string; intensity: number; power: number }
  sceneRadius: number
  orbitRadius: number
  orbitSpeed: number
  inclination: number
  phase: number
  axialTilt: number
  spin: number
  clouds?: boolean
  spot?: boolean
  rings?: { inner: number; outer: number; color: string }
  cameraOffset: [number, number, number]
}

export type SunBody = {
  id: "sun"
  name: string
  classification: string
  summary: string
  description: string
  diameter: string
  distance: string
  period: string
  facts: string[]
}

export type SelectableBody = CelestialBody | SunBody

export const sun: SunBody = {
  id: "sun",
  name: "Sun",
  classification: "G2V star",
  summary: "The star that holds the solar system together.",
  description:
    "The Sun contains more than 99.8 percent of the mass in the solar system. Hydrogen fusion in its core is the source of the sunlight that reaches Earth about eight minutes later. It is a middle-aged main-sequence star, about 4.6 billion years old.",
  diameter: "1.392 million km",
  distance: "Center of the system",
  period: "About 25 days at the equator; one galactic orbit takes roughly 225 to 250 million years",
  facts: [
    "The photosphere, the visible surface, is about 5,500°C.",
    "Sunlight takes about 8 minutes 20 seconds to reach Earth.",
    "The solar wind inflates the heliosphere. Voyager 1 crossed into interstellar space in 2012.",
  ],
}

export const planets: CelestialBody[] = [
  {
    id: "mercury",
    name: "Mercury",
    classification: "Terrestrial planet",
    summary: "The smallest planet, and the closest to the Sun.",
    description:
      "Mercury is a dense, heavily cratered world with almost no atmosphere to soften the Sun. Daytime temperatures reach about 430°C, while the long night falls to about −180°C. A solar day, from one sunrise to the next, lasts 176 Earth days — longer than Mercury’s year.",
    diameter: "4,879 km",
    distance: "57.9 million km (0.39 AU)",
    period: "88.0 Earth days",
    facts: [
      "One sidereal rotation takes about 59 Earth days.",
      "Its orbit is the most elongated of the eight planets.",
      "NASA’s MESSENGER mapped the surface. BepiColombo, a European and Japanese mission, is continuing the study.",
    ],
    shader: "rocky",
    colors: ["#c8c2b8", "#8e877f", "#5e564e"],
    atmosphere: { color: "#d9d4cc", intensity: 0.18, power: 3.2 },
    sceneRadius: 0.075,
    orbitRadius: 1.55,
    orbitSpeed: 0.52,
    inclination: 0.122,
    phase: 0.4,
    axialTilt: 0.0005,
    spin: 0.12,
    cameraOffset: [0.38, 0.24, 0.62],
  },
  {
    id: "venus",
    name: "Venus",
    classification: "Terrestrial planet",
    summary: "A rocky world hidden under a crushing greenhouse sky.",
    description:
      "Venus is wrapped in carbon dioxide and sulfuric-acid clouds. Surface pressure is about 92 times Earth’s, and the average surface temperature is about 464°C, hotter than Mercury. Venus rotates retrograde, so the Sun rises in the west.",
    diameter: "12,104 km",
    distance: "108.2 million km (0.72 AU)",
    period: "224.7 Earth days",
    facts: [
      "One sidereal day lasts 243 Earth days, longer than the Venusian year.",
      "Venus is nearly Earth’s size and radically different in climate.",
      "The surface was mapped by radar, notably NASA’s Magellan mission.",
    ],
    shader: "veil",
    colors: ["#e6c48a", "#c9843f", "#f3e2b6"],
    atmosphere: { color: "#f0c27a", intensity: 0.85, power: 2.1 },
    sceneRadius: 0.11,
    orbitRadius: 2.05,
    orbitSpeed: 0.36,
    inclination: 0.059,
    phase: 1.3,
    axialTilt: 3.096,
    spin: 0.04,
    cameraOffset: [0.48, 0.3, 0.78],
  },
  {
    id: "earth",
    name: "Earth",
    classification: "Terrestrial planet",
    summary: "The only world known to host life.",
    description:
      "Liquid water covers most of Earth. A nitrogen-oxygen atmosphere moderates the climate, and a magnetic field helps shield the surface from the solar wind. One large moon stabilizes the tilt of the axis that gives the planet its seasons.",
    diameter: "12,742 km",
    distance: "149.6 million km (1.00 AU)",
    period: "365.25 days",
    facts: [
      "The equatorial circumference is about 40,075 km.",
      "The Moon orbits at a mean distance of about 384,400 km.",
      "Plate tectonics continuously rebuilds the crust.",
    ],
    shader: "earth",
    colors: ["#1d4e89", "#3e8f4d", "#e7f4f8"],
    atmosphere: { color: "#8ec5ff", intensity: 0.7, power: 2.4 },
    sceneRadius: 0.115,
    orbitRadius: 2.6,
    orbitSpeed: 0.25,
    inclination: 0,
    phase: 0.2,
    axialTilt: 0.409,
    spin: 0.32,
    clouds: true,
    cameraOffset: [0.52, 0.32, 0.86],
  },
  {
    id: "mars",
    name: "Mars",
    classification: "Terrestrial planet",
    summary: "A cold desert with the tallest volcano in the solar system.",
    description:
      "Mars has a thin carbon-dioxide atmosphere. Olympus Mons and the canyon system Valles Marineris dominate its geology. Polar caps of water ice, topped seasonally by dry ice, grow and shrink with the Martian year. Rovers have confirmed that liquid water once flowed across the surface.",
    diameter: "6,779 km",
    distance: "227.9 million km (1.52 AU)",
    period: "687 Earth days",
    facts: [
      "Two small moons, Phobos and Deimos, orbit Mars.",
      "A Martian day lasts 24 hours 37 minutes.",
      "Present-day liquid water is still an open question. Ancient rivers and lakes are well supported by the geology.",
    ],
    shader: "rocky",
    colors: ["#c45c32", "#8a3b24", "#e6b08a"],
    atmosphere: { color: "#e7a090", intensity: 0.32, power: 2.6 },
    sceneRadius: 0.086,
    orbitRadius: 3.15,
    orbitSpeed: 0.19,
    inclination: 0.032,
    phase: 2.4,
    axialTilt: 0.44,
    spin: 0.3,
    cameraOffset: [0.46, 0.28, 0.74],
  },
  {
    id: "jupiter",
    name: "Jupiter",
    classification: "Gas giant",
    summary: "The largest planet, a storm-wrapped world of hydrogen and helium.",
    description:
      "Jupiter has no solid surface. The Great Red Spot is a storm wider than Earth that has been observed for centuries. Its four largest moons — Io, Europa, Ganymede, and Callisto — were found by Galileo in 1610. Europa’s cracked ice is strong evidence for a deep saltwater ocean.",
    diameter: "142,984 km equatorial",
    distance: "778.5 million km (5.20 AU)",
    period: "11.86 Earth years",
    facts: [
      "Ganymede is the largest moon in the solar system, larger than Mercury.",
      "Dozens of smaller moons are known, and the count still changes as surveys improve.",
      "Voyager 1 found a faint ring system in 1979.",
    ],
    shader: "gas",
    colors: ["#e6c7a2", "#b5794a", "#edd7b4"],
    atmosphere: { color: "#f0d7b4", intensity: 0.38, power: 2.5 },
    sceneRadius: 0.28,
    orbitRadius: 4.35,
    orbitSpeed: 0.11,
    inclination: 0.023,
    phase: 0.9,
    axialTilt: 0.054,
    spin: 0.62,
    spot: true,
    cameraOffset: [1.05, 0.62, 1.5],
  },
  {
    id: "saturn",
    name: "Saturn",
    classification: "Gas giant",
    summary: "A pale giant circled by the solar system’s brightest rings.",
    description:
      "Saturn’s rings are ice and rock, from dust to house-sized chunks, and only tens of meters thick in places despite spanning hundreds of thousands of kilometers. The planet’s average density is lower than water. Titan, its largest moon, has a thick atmosphere and methane lakes.",
    diameter: "120,536 km equatorial",
    distance: "1.43 billion km (9.58 AU)",
    period: "29.45 Earth years",
    facts: [
      "Cassini orbited Saturn from 2004 to 2017.",
      "The Huygens probe landed on Titan on 14 January 2005.",
      "Titan is larger than Mercury.",
    ],
    shader: "gas",
    colors: ["#f0ddb0", "#c9a56a", "#efe4c8"],
    atmosphere: { color: "#f3e6c4", intensity: 0.34, power: 2.4 },
    sceneRadius: 0.24,
    orbitRadius: 5.45,
    orbitSpeed: 0.08,
    inclination: 0.043,
    phase: 3.5,
    axialTilt: 0.466,
    spin: 0.58,
    rings: { inner: 1.4, outer: 2.25, color: "#f0e2c0" },
    cameraOffset: [1.55, 0.82, 1.95],
  },
  {
    id: "uranus",
    name: "Uranus",
    classification: "Ice giant",
    summary: "An ice giant that rolls around the Sun almost on its side.",
    description:
      "Uranus is rich in water, ammonia, and methane ices beneath a hydrogen-helium atmosphere. Methane absorbs red light and leaves the planet blue-green. Its axis is tilted about 98 degrees, so seasons last about 21 Earth years.",
    diameter: "51,118 km equatorial",
    distance: "2.87 billion km (19.2 AU)",
    period: "84.0 Earth years",
    facts: [
      "Voyager 2 is the only spacecraft to have visited, flying past in 1986.",
      "A faint ring system and many moons, including Miranda, Ariel, Umbriel, Titania, and Oberon, orbit the planet.",
      "The extreme tilt may be the relic of a giant collision.",
    ],
    shader: "ice",
    colors: ["#b7efe9", "#6ec8c4", "#e9fbff"],
    atmosphere: { color: "#c8fff6", intensity: 0.48, power: 2.2 },
    sceneRadius: 0.15,
    orbitRadius: 6.45,
    orbitSpeed: 0.055,
    inclination: 0.013,
    phase: 4.6,
    axialTilt: 1.708,
    spin: 0.36,
    cameraOffset: [0.78, 0.48, 1.15],
  },
  {
    id: "neptune",
    name: "Neptune",
    classification: "Ice giant",
    summary: "The outermost planet, driven by the fastest winds in the solar system.",
    description:
      "Neptune was predicted from irregularities in Uranus’s orbit before it was seen in 1846. It is an ice giant with winds above 1,000 km/h. Voyager 2 flew past in 1989 and photographed a Great Dark Spot that has since disappeared. Neptune radiates more heat than it receives from the Sun.",
    diameter: "49,528 km equatorial",
    distance: "4.50 billion km (30.1 AU)",
    period: "164.8 Earth years",
    facts: [
      "Triton, the largest moon, orbits retrograde and is likely a captured Kuiper-belt object.",
      "Neptune completed its first full orbit since discovery in 2011.",
      "Its faint rings were confirmed by Voyager 2.",
    ],
    shader: "ice",
    colors: ["#3d5bd9", "#1c2f86", "#9ec0ff"],
    atmosphere: { color: "#7ea2ff", intensity: 0.55, power: 2.2 },
    sceneRadius: 0.145,
    orbitRadius: 7.4,
    orbitSpeed: 0.04,
    inclination: 0.031,
    phase: 5.4,
    axialTilt: 0.494,
    spin: 0.4,
    cameraOffset: [0.76, 0.46, 1.12],
  },
]

const heroOverrides: Record<string, Partial<CelestialBody>> = {
  earth: { sceneRadius: 0.16, orbitRadius: 2.05, orbitSpeed: 0.18, phase: 0.5 },
  mars: { sceneRadius: 0.13, orbitRadius: 2.75, orbitSpeed: 0.14, phase: 2.2 },
  jupiter: { sceneRadius: 0.34, orbitRadius: 3.55, orbitSpeed: 0.09, phase: 1.15 },
  saturn: { sceneRadius: 0.28, orbitRadius: 4.6, orbitSpeed: 0.065, phase: 4.1 },
}

export const heroPlanets: CelestialBody[] = ["earth", "mars", "jupiter", "saturn"].map((id) => {
  const planet = planets.find((item) => item.id === id)
  if (!planet) throw new Error(`Missing planet ${id}`)
  return { ...planet, ...heroOverrides[id] }
})

export function getPlanet(id: string) {
  return planets.find((planet) => planet.id === id) ?? null
}

export function getSelectable(id: string | null): SelectableBody | null {
  if (!id) return null
  if (id === "sun") return sun
  return getPlanet(id)
}

export const shaderKindValue: Record<ShaderKind, number> = {
  rocky: 0,
  earth: 1,
  veil: 2,
  gas: 3,
  ice: 4,
}
