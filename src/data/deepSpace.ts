export type DeepKind = "galaxy" | "nebula" | "black-hole" | "cluster"

export type DeepObject = {
  id: string
  name: string
  kind: DeepKind
  distance: string
  summary: string
  description: string
  facts: string[]
  position: [number, number, number]
  camera: [number, number, number]
}

export const deepObjects: DeepObject[] = [
  {
    id: "milky-way",
    name: "Milky Way",
    kind: "galaxy",
    distance: "We are inside it. The disk is about 100,000 light-years across.",
    summary: "The barred spiral galaxy that contains the Sun.",
    description:
      "The Milky Way is a barred spiral. The Sun sits in the Orion Arm, about 27,000 light-years from the center. From the inside, the disk looks like a pale band of unresolved stars. The schematic you can orbit is a model of that disk, not a photograph from outside.",
    facts: [
      "The galaxy holds on the order of 100 to 400 billion stars.",
      "Sagittarius A*, a black hole of about 4 million solar masses, sits at the center.",
      "The Milky Way and Andromeda are moving toward each other and are expected to meet in roughly 4.5 billion years.",
    ],
    position: [0, 0, 0],
    camera: [0.35, 2.35, 3.15],
  },
  {
    id: "andromeda",
    name: "Andromeda Galaxy",
    kind: "galaxy",
    distance: "About 2.5 million light-years",
    summary: "The nearest large galaxy to the Milky Way.",
    description:
      "Andromeda, catalogued as M31, is a spiral galaxy visible to the unaided eye from dark skies in the northern hemisphere. It is larger than the Milky Way and contains roughly a trillion stars. The spiral drawn here shows the shape of a disk galaxy. It is not an image from a telescope.",
    facts: [
      "Light leaving Andromeda now takes about 2.5 million years to reach us.",
      "It has two prominent companion galaxies, M32 and M110.",
      "Edwin Hubble used Cepheid variable stars in Andromeda to show that it lies outside the Milky Way.",
    ],
    position: [46, 0.2, 0],
    camera: [46.3, 1.7, 3.05],
  },
  {
    id: "orion",
    name: "Orion Nebula",
    kind: "nebula",
    distance: "About 1,300 light-years",
    summary: "A stellar nursery in the sword of Orion.",
    description:
      "The Orion Nebula, M42, is a cloud of gas and dust where stars are forming. Ultraviolet light from young, massive stars ionizes the gas and makes it glow. It is bright enough to see without a telescope as a fuzzy star in Orion’s sword. The colors in this scene interpret that glow. They are not a processed photograph.",
    facts: [
      "The Trapezium, a tight cluster of young stars, lights the nebula from within.",
      "The cloud is part of the much larger Orion Molecular Cloud.",
      "New stars here are still surrounded by disks of gas that may build planets.",
    ],
    position: [-46, -0.1, 1.2],
    camera: [-45.7, 1.15, 4.6],
  },
  {
    id: "m87",
    name: "M87 black hole",
    kind: "black-hole",
    distance: "About 55 million light-years, in the galaxy Messier 87",
    summary: "The first black hole humanity photographed.",
    description:
      "In April 2019 the Event Horizon Telescope released an image of the shadow of the supermassive black hole in Messier 87. The black hole holds about 6.5 billion solar masses. The dark center in that image is not the hole itself. It is the shadow cast on glowing gas. This scene is a schematic of a black hole and its accretion disk.",
    facts: [
      "The Event Horizon Telescope combined radio dishes across Earth to act as one planet-sized telescope.",
      "The jet of M87 stretches thousands of light-years from the galactic center.",
      "A second image, of Sagittarius A*, followed in 2022.",
    ],
    position: [28, -6, -36],
    camera: [28.5, -4.7, -32.5],
  },
  {
    id: "pleiades",
    name: "Pleiades",
    kind: "cluster",
    distance: "About 440 light-years",
    summary: "A young open cluster also called the Seven Sisters.",
    description:
      "The Pleiades, M45, are a group of hot blue stars born together about 100 million years ago. They are passing through a cloud of dust that reflects their light. Six or seven stars are easy to see without a telescope. A photograph reveals hundreds. The points of light here stand in for that cluster.",
    facts: [
      "Open clusters slowly drift apart. The Pleiades will not stay this tight forever.",
      "The reflection nebulosity is dust, shining by scattered starlight rather than by ionized gas.",
      "The cluster is a benchmark for measuring distances to other stars.",
    ],
    position: [0.2, 42, -4],
    camera: [0.55, 43.1, -0.7],
  },
]

export function getDeepObject(id: string | null) {
  if (!id) return deepObjects[0]
  return deepObjects.find((item) => item.id === id) ?? deepObjects[0]
}
