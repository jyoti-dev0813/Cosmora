import * as THREE from "three"
import type { CelestialBody } from "@/data/planets"

const axisX = new THREE.Vector3(1, 0, 0)

export function writeOrbitAngle(
  body: Pick<CelestialBody, "orbitRadius" | "inclination">,
  angle: number,
  target: THREE.Vector3,
) {
  target.set(Math.cos(angle) * body.orbitRadius, 0, Math.sin(angle) * body.orbitRadius)
  if (body.inclination !== 0) target.applyAxisAngle(axisX, body.inclination)
  return target
}

export function writeOrbitPosition(
  body: Pick<CelestialBody, "orbitRadius" | "orbitSpeed" | "phase" | "inclination">,
  time: number,
  target: THREE.Vector3,
) {
  return writeOrbitAngle(body, time * body.orbitSpeed + body.phase, target)
}
