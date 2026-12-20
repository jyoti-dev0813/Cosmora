# COSMORA implementation checklist

Verified in the browser against the running app. Illustrative 3D scale is labeled separately from the measured figures in the panels.

## Phase 1 — Architecture and visual system

- [x] Next.js App Router, TypeScript, Tailwind design tokens
- [x] Shared layout: skip link, navigation, footer credit “Designed & Developed by SHIVONIX”
- [x] Routes: home, solar system, deep space, missions, discoveries, about

## Phase 2 — Galaxy hero

- [x] Live galaxy: procedural sun, orbiting planets, orbit lines, starfield, nebula
- [x] Headline and supporting line match the brief
- [x] Explore Universe and Begin Journey
- [x] Planet chips select a body and open its record

## Phase 3 — Interactive solar system

- [x] Live system with the Sun and eight planets
- [x] Select a planet and read diameter, distance, period, and facts
- [x] On-screen note that sizes and distances are compressed
- [x] Pause, speed, reset, and fullscreen controls are in the scene
- [x] Keyboard hint is visible (arrows, space, minus/plus, escape)

## Phase 4 — Shaders and postprocessing

- [x] Sun surface, planet shading, accretion disk, star points, and nebula shaders draw in the live scenes
- [x] Bloom is on for higher quality tiers and skipped on the low tier
- [x] Depth of field stays on the opening hero beat

## Phase 5 — Scroll story and home sections

- [x] Scrolling the home sky flies the camera and reveals story chapters
- [x] Nebula chapter states that the colors are an interpretation, not a photograph
- [x] Featured objects, universe statistics, discoveries, and the closing call to action render

## Phase 6 — Deep space, missions, discoveries, about

- [x] Deep-space camera flies to the selected object (Milky Way spiral and M87 disk confirmed)
- [x] Objects are spaced so the selected body owns the frame
- [x] Mission list swaps the record; spacecraft schematics render
- [x] Discovery topics filter the archive
- [x] About states the vision, the scale lesson, and the educational purpose
- [x] Menu overlay opens, traps focus, and lists every section

## Phase 7 — Performance, access, and device fit

- [x] Scenes load with dynamic import and pause when the document is hidden
- [x] Quality tiers reduce particles, bloom, and pixel ratio on narrow or low-power devices
- [x] WebGL loss and missing-WebGL fallbacks are in place
- [x] Custom cursor, skip link, pressed states, and live regions are present
- [x] Narrow layout keeps controls reachable; long introductions wait until a wide screen
- [ ] Fullscreen and a drag-to-orbit pass were not completed inside the embedded browser

## Known limits

- `THREE.Clock` deprecation comes from Drei and does not stop the scenes.
- Desktop navigation appears from the `lg` breakpoint. Narrow windows use the menu.
- Procedural surfaces and spacecraft are schematics. Measured values stay in the text.
