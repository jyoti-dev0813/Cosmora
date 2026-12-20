"use client"

import { useRef, type RefObject } from "react"
import { useFrame } from "@react-three/fiber"
import { Text } from "@react-three/drei"
import * as THREE from "three"
import { heroPlanets, sun } from "@/data/planets"
import type { Quality } from "@/lib/quality"
import { cameraKeys, type StoryProgress } from "@/lib/story"
import { writeOrbitPosition } from "@/lib/orbit"
import { CentralStar } from "@/components/canvas/bodies/CentralStar"
import { MorphBody } from "@/components/canvas/bodies/MorphBody"
import { NebulaClouds } from "@/components/canvas/bodies/NebulaClouds"
import { OrbitLine } from "@/components/canvas/bodies/OrbitLine"
import { ProceduralPlanet } from "@/components/canvas/bodies/ProceduralPlanet"
import { Starfield } from "@/components/canvas/bodies/Starfield"
import { SceneEffects } from "@/components/canvas/galaxy/SceneEffects"

const keyPositions = cameraKeys.map((key) => new THREE.Vector3(...key.pos))
const keyLooks = cameraKeys.map((key) => new THREE.Vector3(...key.look))

function samplePath(progress: number, position: THREE.Vector3, look: THREE.Vector3) {
  const t = THREE.MathUtils.clamp(progress, 0, 1)
  let index = 0
  while (index < cameraKeys.length - 2 && cameraKeys[index + 1].t < t) index += 1
  const span = cameraKeys[index + 1].t - cameraKeys[index].t || 1
  const amount = (t - cameraKeys[index].t) / span
  const smooth = amount * amount * (3 - 2 * amount)
  position.lerpVectors(keyPositions[index], keyPositions[index + 1], smooth)
  look.lerpVectors(keyLooks[index], keyLooks[index + 1], smooth)
}

function ScrollCamera({
  progressRef,
  reduced,
}: {
  progressRef: RefObject<StoryProgress>
  reduced: boolean
}) {
  const position = useRef(new THREE.Vector3())
  const look = useRef(new THREE.Vector3())

  useFrame((state) => {
    const progress = reduced ? 0 : (progressRef.current?.p ?? 0)
    samplePath(progress, position.current, look.current)
    const parallax = reduced ? 0.15 : 1 - THREE.MathUtils.smoothstep(progress, 0.02, 0.16)
    position.current.x += state.pointer.x * 0.85 * parallax
    position.current.y += state.pointer.y * 0.42 * parallax
    look.current.x += state.pointer.x * 0.18 * parallax
    const blend = reduced ? 1 : 0.075
    state.camera.position.lerp(position.current, blend)
    state.camera.lookAt(look.current)
  })

  return null
}

function OrbitingPlanet({
  body,
  selected,
  segments,
  motion,
  onSelect,
}: {
  body: (typeof heroPlanets)[number]
  selected: boolean
  segments: number
  motion: number
  onSelect: () => void
}) {
  const group = useRef<THREE.Group>(null)
  const scratch = useRef(new THREE.Vector3())

  useFrame((state) => {
    if (!group.current) return
    writeOrbitPosition(body, state.clock.elapsedTime * motion, scratch.current)
    group.current.position.copy(scratch.current)
    group.current.rotation.z = state.pointer.y * 0.04
  })

  return (
    <group ref={group}>
      <ProceduralPlanet
        body={body}
        selected={selected}
        segments={segments}
        motion={motion}
        onSelect={onSelect}
      />
    </group>
  )
}

export function GalaxyWorld({
  progressRef,
  selectedId,
  onSelect,
  quality,
}: {
  progressRef: RefObject<StoryProgress>
  selectedId: string | null
  onSelect: (id: string | null) => void
  quality: Quality
}) {
  const motion = quality.reduced ? 0 : 1

  return (
    <>
      <color attach="background" args={["#03040a"]} />
      <ScrollCamera progressRef={progressRef} reduced={quality.reduced} />
      <ambientLight intensity={0.05} />
      <pointLight position={[4, 2, 3]} intensity={4} color="#7eb6ff" />
      <Starfield count={quality.stars} motion={motion} />
      <NebulaClouds count={quality.nebulaPlanes} warp={progressRef} />
      <CentralStar
        radius={0.72}
        selected={selectedId === sun.id}
        onSelect={() => onSelect(selectedId === sun.id ? null : sun.id)}
      />
      {heroPlanets.map((planet) => (
        <OrbitLine key={`${planet.id}-path`} body={planet} selected={selectedId === planet.id} />
      ))}
      {heroPlanets.map((planet) => (
        <OrbitingPlanet
          key={planet.id}
          body={planet}
          selected={selectedId === planet.id}
          segments={quality.segments}
          motion={motion}
          onSelect={() => onSelect(selectedId === planet.id ? null : planet.id)}
        />
      ))}
      {quality.tier !== "low" ? <MorphBody motion={motion} /> : null}
      {quality.tier === "high" ? (
        <Text
          position={[0, -1.7, -1.2]}
          fontSize={0.42}
          letterSpacing={0.28}
          color="#9be7ff"
          fillOpacity={0.16}
          anchorX="center"
          anchorY="middle"
        >
          COSMORA
        </Text>
      ) : null}
      <SceneEffects quality={quality} progressRef={progressRef} />
    </>
  )
}
