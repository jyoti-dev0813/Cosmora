export type CraftType = "crew" | "flyby" | "telescope" | "rover" | "orbiter"

export type Mission = {
  id: string
  name: string
  year: string
  agency: string
  craft: CraftType
  craftLabel: string
  summary: string
  profile: string
  objectives: string[]
  timeline: { year: string; event: string }[]
}

export const missions: Mission[] = [
  {
    id: "apollo-11",
    name: "Apollo 11",
    year: "1969",
    agency: "NASA",
    craft: "crew",
    craftLabel: "Crewed lunar spacecraft",
    summary: "The first landing of humans on the Moon.",
    profile:
      "Neil Armstrong and Buzz Aldrin landed the Eagle in the Sea of Tranquility on 20 July 1969 while Michael Collins orbited overhead in Columbia. They spent about 21 hours on the surface, collected 21.5 kilograms of rock and soil, and left experiments that continued to send data after they departed.",
    objectives: [
      "Land a crew on the Moon and return them safely.",
      "Collect samples and deploy surface experiments.",
      "Photograph the landscape and the Earth from another world.",
    ],
    timeline: [
      { year: "16 Jul 1969", event: "Saturn V launches from Kennedy Space Center." },
      { year: "20 Jul 1969", event: "Eagle lands. Armstrong steps onto the surface." },
      { year: "21 Jul 1969", event: "The ascent stage leaves the Moon." },
      { year: "24 Jul 1969", event: "Columbia splashes down in the Pacific." },
    ],
  },
  {
    id: "voyager",
    name: "Voyager",
    year: "1977",
    agency: "NASA",
    craft: "flyby",
    craftLabel: "Interstellar probe",
    summary: "Two probes that toured the outer planets and then kept going.",
    profile:
      "Voyager 1 and Voyager 2 launched in 1977 to use a rare alignment of the outer planets. Voyager 1 flew past Jupiter and Saturn, then headed out of the planetary plane. It entered interstellar space in 2012. Voyager 2 visited Jupiter, Saturn, Uranus, and Neptune, and crossed the heliopause in 2018. Both carry a Golden Record of sounds and images from Earth.",
    objectives: [
      "Fly through the systems of the outer planets.",
      "Measure the solar wind out to the edge of the heliosphere.",
      "Carry a message from Earth beyond the planets.",
    ],
    timeline: [
      { year: "1977", event: "Both spacecraft launch." },
      { year: "1979", event: "Jupiter flybys reveal rings, lightning, and active moons." },
      { year: "1986–1989", event: "Voyager 2 is still the only craft to visit Uranus and Neptune." },
      { year: "2012", event: "Voyager 1 enters interstellar space." },
    ],
  },
  {
    id: "hubble",
    name: "Hubble Space Telescope",
    year: "1990",
    agency: "NASA and ESA",
    craft: "telescope",
    craftLabel: "Orbital observatory",
    summary: "A telescope above the atmosphere that remade the picture of the universe.",
    profile:
      "Hubble launched on 24 April 1990 into low Earth orbit. A flawed mirror was corrected by servicing astronauts in 1993. From above the blurring of the air it has measured the expansion of the universe, watched storms on the outer planets, and held long exposures that turned blank sky into fields of galaxies.",
    objectives: [
      "Observe from ultraviolet to near-infrared without atmospheric blur.",
      "Measure distances and the expansion rate of the universe.",
      "Track planets, moons, and transient events over decades.",
    ],
    timeline: [
      { year: "1990", event: "Discovery deploys Hubble." },
      { year: "1993", event: "Servicing mission corrects the mirror." },
      { year: "1995", event: "The first Hubble Deep Field is released." },
      { year: "2004", event: "The Ultra Deep Field gathers a million seconds of light." },
    ],
  },
  {
    id: "cassini",
    name: "Cassini–Huygens",
    year: "1997",
    agency: "NASA, ESA, and ASI",
    craft: "orbiter",
    craftLabel: "Saturn orbiter and Titan lander",
    summary: "Thirteen years in orbit around Saturn, and a landing on Titan.",
    profile:
      "Cassini entered Saturn orbit in 2004. The European Huygens probe detached and landed on Titan on 14 January 2005, returning images from a methane-shaped surface. Cassini later sampled the plumes of Enceladus, watched seasons turn, and in 2017 burned up in Saturn’s atmosphere so it would never contaminate an ocean-bearing moon.",
    objectives: [
      "Map Saturn, its rings, and its moons across a full season.",
      "Land a probe on Titan.",
      "Look for the conditions that might support life on icy moons.",
    ],
    timeline: [
      { year: "1997", event: "Launch toward the outer solar system." },
      { year: "2004", event: "Cassini arrives at Saturn." },
      { year: "2005", event: "Huygens lands on Titan." },
      { year: "2017", event: "The Grand Finale ends in Saturn’s atmosphere." },
    ],
  },
  {
    id: "perseverance",
    name: "Perseverance",
    year: "2021",
    agency: "NASA",
    craft: "rover",
    craftLabel: "Mars rover",
    summary: "A rover caching samples in a former lakebed, with a helicopter beside it.",
    profile:
      "Perseverance landed in Jezero Crater on 18 February 2021. The crater once held a lake fed by a river delta, which makes it a careful place to search for signs of ancient microbial life. The rover drills rock cores and seals them for a future return to Earth. Ingenuity, the helicopter it carried, proved that powered flight is possible in Martian air.",
    objectives: [
      "Study a delta where water once deposited sediment.",
      "Cache samples for return to Earth.",
      "Test technologies, including oxygen production and aerial scouting.",
    ],
    timeline: [
      { year: "30 Jul 2020", event: "Launch from Cape Canaveral." },
      { year: "18 Feb 2021", event: "Landing in Jezero Crater." },
      { year: "19 Apr 2021", event: "Ingenuity makes the first powered flight on another world." },
      { year: "2021 onward", event: "Sample tubes are filled and stored on the surface." },
    ],
  },
  {
    id: "new-horizons",
    name: "New Horizons",
    year: "2006",
    agency: "NASA",
    craft: "flyby",
    craftLabel: "Outer solar system flyby",
    summary: "The first reconnaissance of Pluto, then a world farther out.",
    profile:
      "New Horizons launched in 2006 and flew past Pluto and its moons on 14 July 2015, revealing glaciers of nitrogen ice and mountains of water ice. On 1 January 2019 it passed Arrokoth, a contact binary in the Kuiper belt and the most distant object ever explored up close. The spacecraft is now on an escape trajectory through the belt.",
    objectives: [
      "Map Pluto and Charon during a single fast flyby.",
      "Study the Kuiper belt beyond Neptune.",
      "Measure the dust and charged particles of the outer system.",
    ],
    timeline: [
      { year: "2006", event: "Launch. Pluto is still classified as a planet that year." },
      { year: "14 Jul 2015", event: "Pluto flyby." },
      { year: "1 Jan 2019", event: "Arrokoth flyby." },
    ],
  },
  {
    id: "jwst",
    name: "James Webb Space Telescope",
    year: "2021",
    agency: "NASA, ESA, and CSA",
    craft: "telescope",
    craftLabel: "Infrared observatory",
    summary: "An infrared telescope stationed 1.5 million kilometers from Earth.",
    profile:
      "JWST launched on 25 December 2021 and reached the Sun–Earth L2 region, where a sunshield the size of a tennis court keeps the mirrors cold. Science operations began in 2022. Infrared vision lets it see through dust, measure atmospheres of planets around other stars, and catch galaxies whose light has been stretched by cosmic expansion.",
    objectives: [
      "Observe the first galaxies and the formation of stars.",
      "Measure the chemistry of exoplanet atmospheres.",
      "Study dust-hidden regions of the Milky Way and nearby galaxies.",
    ],
    timeline: [
      { year: "25 Dec 2021", event: "Launch on Ariane 5." },
      { year: "Jan 2022", event: "The sunshield and mirrors finish unfolding." },
      { year: "Jul 2022", event: "The first full-color science images are released." },
    ],
  },
  {
    id: "artemis",
    name: "Artemis",
    year: "2022",
    agency: "NASA and partners",
    craft: "crew",
    craftLabel: "Crewed lunar program",
    summary: "A program to return astronauts to the Moon and practice for Mars.",
    profile:
      "Artemis is NASA’s program for sustained human exploration of the Moon. Artemis I, flown in 2022, sent an uncrewed Orion spacecraft around the Moon and back. Later flights are planned to carry astronauts, including the first woman and the first person of color to walk on the lunar surface, and to build the experience needed for a journey to Mars.",
    objectives: [
      "Prove Orion and the Space Launch System on a lunar trajectory.",
      "Land crews near the lunar south pole.",
      "Learn how to live and work away from Earth for long periods.",
    ],
    timeline: [
      { year: "16 Nov 2022", event: "Artemis I launches." },
      { year: "Nov 2022", event: "Orion flies a distant retrograde orbit around the Moon." },
      { year: "11 Dec 2022", event: "Orion splashes down after an uncrewed lunar flight." },
    ],
  },
]
