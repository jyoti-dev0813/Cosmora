export type DiscoveryTopic = "black-holes" | "exoplanets" | "galaxies" | "solar-system" | "physics"

export type Discovery = {
  id: string
  year: string
  title: string
  topic: DiscoveryTopic
  topicLabel: string
  summary: string
  explanation: string
  why: string
}

export const topicFilters: { id: "all" | DiscoveryTopic; label: string }[] = [
  { id: "all", label: "All" },
  { id: "black-holes", label: "Black holes" },
  { id: "exoplanets", label: "Exoplanets" },
  { id: "galaxies", label: "Galaxies" },
  { id: "solar-system", label: "Solar system" },
  { id: "physics", label: "Physics" },
]

export const discoveries: Discovery[] = [
  {
    id: "m87-image",
    year: "2019",
    title: "A photograph of a black hole’s shadow",
    topic: "black-holes",
    topicLabel: "Black holes",
    summary:
      "The Event Horizon Telescope published the first image of a black hole, the supermassive object in the galaxy M87.",
    explanation:
      "A black hole does not emit light from inside its event horizon, so it cannot be photographed the way a planet can. Gas falling inward heats up and shines. Gravity bends that light, leaving a dark shadow surrounded by a bright ring. The telescope that captured it was not one dish. Radio observatories across the planet observed together, and the combined data reconstructed an image as sharp as a single Earth-sized antenna.",
    why: "The image tested general relativity in the strongest gravity humans have resolved. The measured shadow matches a black hole of about 6.5 billion solar masses.",
  },
  {
    id: "sagittarius-a",
    year: "2022",
    title: "The black hole at the center of the Milky Way",
    topic: "black-holes",
    topicLabel: "Black holes",
    summary:
      "The same array imaged Sagittarius A*, the black hole that anchors our own galaxy.",
    explanation:
      "Sagittarius A* holds about 4 million solar masses and sits about 27,000 light-years away. It is much less massive than M87’s black hole, and the gas around it changes quickly, which made the image harder to reconstruct. Stars have been watched orbiting this invisible mass for decades. The 2022 image shows the glowing gas at its edge.",
    why: "Two black holes of very different mass produced the same kind of shadow. That is what the theory predicts, and it ties the galactic center to an object we can now see.",
  },
  {
    id: "gravitational-waves",
    year: "2015",
    title: "Gravitational waves from colliding black holes",
    topic: "physics",
    topicLabel: "Physics",
    summary:
      "LIGO detected a ripple in spacetime from two black holes that merged more than a billion light-years away.",
    explanation:
      "On 14 September 2015 the detectors in Louisiana and Washington recorded a brief chirp. Each black hole was roughly 30 times the mass of the Sun. As they spiraled together they shook spacetime itself, and the wave stretched and squeezed the detectors by a fraction of a proton’s width. The signal matched the waveform predicted by general relativity.",
    why: "Gravitational waves opened a way to study collisions that give off little or no light. Later runs have recorded neutron-star mergers as well, including one seen with ordinary telescopes.",
  },
  {
    id: "51-pegasi",
    year: "1995",
    title: "A planet orbiting a Sun-like star",
    topic: "exoplanets",
    topicLabel: "Exoplanets",
    summary:
      "Michel Mayor and Didier Queloz found 51 Pegasi b, the first planet discovered around a star like the Sun.",
    explanation:
      "The planet does not need to be seen directly. As it orbits, it tugs the star, and that motion shifts the star’s spectral lines. 51 Pegasi b is a gas giant orbiting in only 4.2 days, far closer than Mercury. Worlds like it are now called hot Jupiters. Pulsar planets had been found in 1992, but 51 Pegasi b showed that ordinary stars host planets too.",
    why: "The discovery began the exoplanet census. Thousands of planets are now confirmed, and many planetary systems look nothing like ours.",
  },
  {
    id: "trappist-1",
    year: "2017",
    title: "Seven Earth-sized worlds around TRAPPIST-1",
    topic: "exoplanets",
    topicLabel: "Exoplanets",
    summary:
      "A small, cool star about 40 light-years away hosts seven rocky planets, several of them in the temperate zone.",
    explanation:
      "The planets were found by the dips they make when they cross the star. Their sizes are close to Earth’s, and their masses, measured from the way they tug one another, imply rocky compositions. TRAPPIST-1 is a red dwarf, so a temperate orbit sits very close to the star. Whether any of the planets has an atmosphere is a question telescopes, including JWST, are still working through.",
    why: "Compact systems of small planets are common. TRAPPIST-1 is nearby enough that those atmospheres can actually be studied.",
  },
  {
    id: "jwst-deep",
    year: "2022",
    title: "Galaxies from the first few hundred million years",
    topic: "galaxies",
    topicLabel: "Galaxies",
    summary:
      "The James Webb Space Telescope began resolving galaxies whose light left when the universe was only a few hundred million years old.",
    explanation:
      "JWST observes in infrared, where the light of the most distant galaxies has been stretched by the expansion of space. Its first deep fields showed galaxies that are brighter and more structurally developed than many early models expected at that age. Infrared spectra have also measured molecules in exoplanet atmospheres, including carbon dioxide and sulfur dioxide in the hot gas giant WASP-39b.",
    why: "Seeing the first generations of galaxies is how cosmology checks the timeline from the Big Bang to the Milky Way.",
  },
  {
    id: "hubble-deep-field",
    year: "2004",
    title: "The Hubble Ultra Deep Field",
    topic: "galaxies",
    topicLabel: "Galaxies",
    summary:
      "A long stare at an almost empty patch of sky revealed thousands of galaxies.",
    explanation:
      "Hubble pointed at a tiny region in the constellation Fornax and collected light for about a million seconds. Most of the dots in the finished image are not stars. They are galaxies at many distances, some seen as they were when the universe was under a billion years old. Later infrared additions pushed the view even farther.",
    why: "The deep field made the scale of the universe concrete: a dark patch of sky the size of a grain of sand held a history of galaxies.",
  },
  {
    id: "mars-water",
    year: "2004",
    title: "Water in the story of Mars",
    topic: "solar-system",
    topicLabel: "Solar system",
    summary:
      "Orbiters and rovers have shown that Mars once had rivers, lakes, and abundant water ice.",
    explanation:
      "The Opportunity and Curiosity rovers found sedimentary rocks, rounded pebbles, and minerals that form in water. Orbiters mapped valley networks and ice at the poles and in the subsurface. Some dark streaks were once proposed as present-day liquid water. Later work favors dry flows of sand for many of them. Liquid water on Mars today remains an active research question. The ancient wet climate does not.",
    why: "A world that once held lakes is a world worth searching for signs of past habitability. Perseverance is caching samples from one of those lake basins.",
  },
  {
    id: "europa-ocean",
    year: "1998",
    title: "An ocean under Europa’s ice",
    topic: "solar-system",
    topicLabel: "Solar system",
    summary:
      "Magnetic measurements from Galileo are strong evidence that Europa hides a global saltwater ocean.",
    explanation:
      "Jupiter’s magnetic field sweeps across Europa. Galileo detected an induced magnetic response, the kind expected if a conducting liquid, such as salty water, lies beneath the ice. The surface is young and cross-cut by ridges, as if the ice has shifted over a mobile interior. Plume searches continue. The ocean itself has not been seen directly.",
    why: "A saltwater ocean in contact with a rocky seafloor is one of the most promising places in the solar system to look for life beyond Earth.",
  },
]

export const featuredDiscoveries = [discoveries[0], discoveries[3], discoveries[5]]
