"use client"

import { useEffect, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib"
import * as THREE from "three"
import { deepObjects, type DeepObject } from "@/data/deepSpace"
import type { Quality } from "@/lib/quality"
import { BlackHole } from "@/components/canvas/bodies/BlackHole"
import { NebulaCard } from "@/components/canvas/bodies/NebulaClouds"
import { SpiralGalaxy } from "@/components/canvas/bodies/SpiralGalaxy"
import { StarCluster } from "@/components/canvas/bodies/StarCluster"
import { Starfield } from "@/components/canvas/bodies/Starfield"

function DeepBody({
  object,
  selected,
  quality,
  onSelect,
}: {
  object: DeepObject
  selected: boolean
  quality: Quality
  onSelect: () => void
}) {
  const motion = quality.reduced ? 0 : 1
  const stars = quality.tier === "low" ? 1600 : quality.tier === "medium" ? 2200 : 2800

  return (
    <group position={object.position}>
      {selected ? <pointLight intensity={1.6} distance={9} color="#d7e8ff" /> : null}
      {object.kind === "galaxy" ? (
        <SpiralGalaxy
          count={stars}
          radius={object.id === "andromeda" ? 1.35 : 1.7}
          core={object.id === "andromeda" ? "#ffe0b0" : "#fff4d2"}
          arm={object.id === "andromeda" ? "#7eb6ff" : "#9b8cff"}
          seed={object.id === "andromeda" ? 8 : 4}
          spin={object.id === "andromeda" ? -1 : 1}
          motion={motion}
          onSelect={onSelect}
        />
      ) : null}
      {object.kind === "nebula" ? (
        <group onClick={(event) => event.stopPropagation()}>
          <NebulaCard />
          <mesh
            onClick={(event) => {
              event.stopPropagation()
              onSelect()
            }}
          >
            <sphereGeometry args={[1.2, 16, 16]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          </mesh>
        </group>
      ) : null}
      {object.kind === "black-hole" ? <BlackHole motion={motion} onSelect={onSelect} /> : null}
      {object.kind === "cluster" ? <StarCluster onSelect={onSelect} /> : null}
    </group>
  )
}

function DeepRig({
  object,
  reduced,
}: {
  object: DeepObject
  reduced: boolean
}) {
  const controls = useRef<OrbitControlsImpl>(null)
  const taken = useRef(false)
  const focus = useRef(0)
  const raise = useRef(false)
  const cameraTarget = useRef(new THREE.Vector3(...object.camera))
  const lookTarget = useRef(new THREE.Vector3(...object.position))

  useEffect(() => {
    const query = window.matchMedia("(max-width: 1023px)")
    const sync = () => {
      raise.current = query.matches
    }
    sync()
    query.addEventListener("change", sync)
    return () => query.removeEventListener("change", sync)
  }, [])

  useEffect(() => {
    taken.current = false
    focus.current = 0
    cameraTarget.current.set(...object.camera)
    lookTarget.current.set(...object.position)
  }, [object])

  useFrame((state, delta) => {
    const lift = raise.current ? 0.2 : 0
    lookTarget.current.set(object.position[0], object.position[1] - lift, object.position[2])
    if (!taken.current && focus.current < 1) {
      if (reduced) {
        state.camera.position.copy(cameraTarget.current)
        focus.current = 1
      } else {
        focus.current = Math.min(1, focus.current + delta / 1.15)
        state.camera.position.lerp(cameraTarget.current, 0.08)
      }
    }
    controls.current?.target.lerp(lookTarget.current, reduced ? 1 : 0.12)
  }, -1)

  return (
    <OrbitControls
      ref={controls}
      enablePan={false}
      enableDamping
      dampingFactor={0.08}
      minDistance={1.4}
      maxDistance={16}
      onStart={() => {
        taken.current = true
      }}
    />
  )
}

export function DeepWorld({
  object,
  onSelect,
  quality,
}: {
  object: DeepObject
  onSelect: (id: string) => void
  quality: Quality
}) {
  return (
    <>
      <color attach="background" args={["#03040a"]} />
      <DeepRig object={object} reduced={quality.reduced} />
      <ambientLight intensity={0.08} />
      <pointLight position={[2, 3, 4]} intensity={6} color="#ffc891" />
      <Starfield count={Math.max(800, Math.round(quality.stars * 0.4))} seed={23} motion={quality.reduced ? 0 : 1} />
      {deepObjects.map((item) => (
        <DeepBody
          key={item.id}
          object={item}
          selected={item.id === object.id}
          quality={quality}
          onSelect={() => onSelect(item.id)}
        />
      ))}
    </>
  )
}
