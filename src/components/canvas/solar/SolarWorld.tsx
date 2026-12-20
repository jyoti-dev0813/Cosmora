"use client"

import { useEffect, useLayoutEffect, useRef, type RefObject } from "react"
import { useFrame } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib"
import * as THREE from "three"
import { getPlanet, planets, sun } from "@/data/planets"
import type { Quality } from "@/lib/quality"
import { writeOrbitPosition } from "@/lib/orbit"
import { CentralStar } from "@/components/canvas/bodies/CentralStar"
import { OrbitLine } from "@/components/canvas/bodies/OrbitLine"
import { ProceduralPlanet } from "@/components/canvas/bodies/ProceduralPlanet"
import { Starfield } from "@/components/canvas/bodies/Starfield"

function AsteroidBelt({ count, motion }: { count: number; motion: number }) {
  const mesh = useRef<THREE.InstancedMesh>(null)
  const group = useRef<THREE.Group>(null)
  const shader = useRef<{ uniforms: Record<string, { value: number }> } | null>(null)

  useLayoutEffect(() => {
    const current = mesh.current
    if (!current) return
    const dummy = new THREE.Object3D()
    for (let index = 0; index < count; index += 1) {
      const angle = (index / count) * Math.PI * 2 + Math.random() * 0.18
      const radius = 3.62 + Math.random() * 0.46
      dummy.position.set(
        Math.cos(angle) * radius,
        (Math.random() - 0.5) * 0.14,
        Math.sin(angle) * radius,
      )
      dummy.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI)
      dummy.scale.setScalar(0.016 + Math.random() * 0.03)
      dummy.updateMatrix()
      current.setMatrixAt(index, dummy.matrix)
    }
    current.instanceMatrix.needsUpdate = true
    current.computeBoundingSphere()
  }, [count])

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.018 * motion
    if (shader.current?.uniforms.uTime) shader.current.uniforms.uTime.value += delta * motion
  })

  if (count < 1) return null

  return (
    <group ref={group}>
      <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#c5ceda"
          roughness={0.84}
          metalness={0.06}
          onBeforeCompile={(compiled) => {
            compiled.uniforms.uTime = { value: 0 }
            compiled.vertexShader = `uniform float uTime;\n${compiled.vertexShader}`
            compiled.vertexShader = compiled.vertexShader.replace(
              "#include <begin_vertex>",
              `#include <begin_vertex>
               transformed += normal * sin(position.x * 5.0 + uTime * 0.7) * 0.16;`,
            )
            shader.current = compiled
          }}
        />
      </instancedMesh>
    </group>
  )
}

function OrbitingPlanet({
  id,
  timeRef,
  selected,
  segments,
  motion,
  onSelect,
}: {
  id: string
  timeRef: RefObject<number>
  selected: boolean
  segments: number
  motion: number
  onSelect: () => void
}) {
  const body = getPlanet(id)
  const group = useRef<THREE.Group>(null)
  const scratch = useRef(new THREE.Vector3())

  useFrame(() => {
    if (!group.current || !body) return
    writeOrbitPosition(body, timeRef.current ?? 0, scratch.current)
    group.current.position.copy(scratch.current)
  })

  if (!body) return null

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

function SolarRig({
  timeRef,
  selectedId,
  paused,
  speed,
  reduced,
  resetToken,
}: {
  timeRef: RefObject<number>
  selectedId: string | null
  paused: boolean
  speed: number
  reduced: boolean
  resetToken: number
}) {
  const controls = useRef<OrbitControlsImpl>(null)
  const focus = useRef(0)
  const taken = useRef(false)
  const target = useRef(new THREE.Vector3())
  const desired = useRef(new THREE.Vector3())
  const offset = useRef(new THREE.Vector3(0, 6.2, 11.5))

  useEffect(() => {
    focus.current = 0
    taken.current = false
    if (!selectedId) offset.current.set(0, 6.2, 11.5)
    else if (selectedId === "sun") offset.current.set(0, 0.9, 2.55)
    else {
      const planet = getPlanet(selectedId)
      if (planet) offset.current.set(...planet.cameraOffset)
    }
  }, [selectedId, resetToken])

  useFrame((state, delta) => {
    if (!paused && timeRef.current != null) timeRef.current += Math.min(delta, 0.05) * speed
    const planet = selectedId && selectedId !== "sun" ? getPlanet(selectedId) : null
    if (planet && timeRef.current != null) writeOrbitPosition(planet, timeRef.current, target.current)
    else target.current.set(0, 0, 0)
    desired.current.copy(target.current).add(offset.current)
    if (!taken.current && focus.current < 1) {
      if (reduced) {
        state.camera.position.copy(desired.current)
        focus.current = 1
      } else {
        focus.current = Math.min(1, focus.current + delta / 1.2)
        state.camera.position.lerp(desired.current, 0.09)
      }
    }
    if (controls.current) controls.current.target.copy(target.current)
  }, -1)

  return (
    <OrbitControls
      ref={controls}
      enablePan={false}
      enableDamping
      dampingFactor={0.08}
      minDistance={1.15}
      maxDistance={24}
      maxPolarAngle={Math.PI * 0.86}
      minPolarAngle={0.12}
      onStart={() => {
        taken.current = true
      }}
    />
  )
}

export function SolarWorld({
  selectedId,
  onSelect,
  paused,
  speed,
  quality,
  resetToken,
}: {
  selectedId: string | null
  onSelect: (id: string | null) => void
  paused: boolean
  speed: number
  quality: Quality
  resetToken: number
}) {
  const timeRef = useRef(0)
  const motion = paused || quality.reduced ? 0 : 1

  return (
    <>
      <color attach="background" args={["#03040a"]} />
      <SolarRig
        timeRef={timeRef}
        selectedId={selectedId}
        paused={paused}
        speed={speed}
        reduced={quality.reduced}
        resetToken={resetToken}
      />
      <ambientLight intensity={0.06} />
      <pointLight position={[5, 3, 4]} intensity={3} color="#8eb6ff" />
      <Starfield count={Math.max(700, Math.round(quality.stars * 0.45))} seed={19} motion={motion} />
      <CentralStar
        radius={0.55}
        selected={selectedId === sun.id}
        onSelect={() => onSelect(selectedId === sun.id ? null : sun.id)}
      />
      {planets.map((planet) => (
        <OrbitLine key={`${planet.id}-path`} body={planet} selected={selectedId === planet.id} />
      ))}
      {planets.map((planet) => (
        <OrbitingPlanet
          key={planet.id}
          id={planet.id}
          timeRef={timeRef}
          selected={selectedId === planet.id}
          segments={quality.segments}
          motion={motion}
          onSelect={() => onSelect(selectedId === planet.id ? null : planet.id)}
        />
      ))}
      <AsteroidBelt count={quality.asteroids} motion={motion} />
    </>
  )
}
