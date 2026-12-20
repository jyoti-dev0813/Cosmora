"use client"

import { useEffect, useMemo } from "react"
import * as THREE from "three"
import type { CelestialBody } from "@/data/planets"
import { writeOrbitAngle } from "@/lib/orbit"

export function OrbitLine({ body, selected = false }: { body: CelestialBody; selected?: boolean }) {
  const line = useMemo(() => {
    const points: THREE.Vector3[] = []
    const cursor = new THREE.Vector3()
    for (let i = 0; i <= 160; i += 1) {
      writeOrbitAngle(body, (i / 160) * Math.PI * 2, cursor)
      points.push(cursor.clone())
    }
    const geometry = new THREE.BufferGeometry().setFromPoints(points)
    geometry.computeBoundingSphere()
    const material = new THREE.LineBasicMaterial({
      color: selected ? "#9be7ff" : "#8ea3c4",
      transparent: true,
      opacity: selected ? 0.9 : 0.32,
    })
    return new THREE.Line(geometry, material)
  }, [body, selected])

  useEffect(
    () => () => {
      line.geometry.dispose()
      const material = line.material
      if (!Array.isArray(material)) material.dispose()
    },
    [line],
  )

  return <primitive object={line} />
}
