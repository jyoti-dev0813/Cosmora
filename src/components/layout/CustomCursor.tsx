"use client"

import { useEffect, useRef } from "react"
import { useFinePointer, useReducedMotion } from "@/hooks/useReducedMotion"

export function CustomCursor() {
  const fine = useFinePointer()
  const reduced = useReducedMotion()
  const ring = useRef<HTMLDivElement>(null)
  const dot = useRef<HTMLDivElement>(null)
  const active = fine && !reduced

  useEffect(() => {
    document.documentElement.classList.toggle("has-cursor", active)
    return () => document.documentElement.classList.remove("has-cursor")
  }, [active])

  useEffect(() => {
    if (!active) return
    const ringElement = ring.current
    const dotElement = dot.current
    if (!ringElement || !dotElement) return
    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let currentX = x
    let currentY = y
    let frame = 0

    const onMove = (event: MouseEvent) => {
      x = event.clientX
      y = event.clientY
    }
    const onOver = (event: MouseEvent) => {
      const target = event.target
      if (!(target instanceof Element)) return
      if (target.closest("canvas")) return
      const hoverable = target.closest("a, button, input, select, textarea, label, [data-hover]")
      document.documentElement.dataset.cursor = hoverable ? "hover" : ""
    }
    const tick = () => {
      currentX += (x - currentX) * 0.18
      currentY += (y - currentY) * 0.18
      const hovering = document.documentElement.dataset.cursor === "hover"
      const scale = hovering ? 1.55 : 1
      ringElement.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) scale(${scale})`
      dotElement.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
      frame = window.requestAnimationFrame(tick)
    }

    window.addEventListener("mousemove", onMove)
    window.addEventListener("mouseover", onOver)
    frame = window.requestAnimationFrame(tick)
    return () => {
      window.removeEventListener("mousemove", onMove)
      window.removeEventListener("mouseover", onOver)
      window.cancelAnimationFrame(frame)
    }
  }, [active])

  if (!active) return null

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[80]">
      <div
        ref={ring}
        className="absolute top-0 left-0 h-9 w-9 rounded-full border border-ice/80"
      />
      <div ref={dot} className="absolute top-0 left-0 h-1.5 w-1.5 rounded-full bg-ice" />
    </div>
  )
}
