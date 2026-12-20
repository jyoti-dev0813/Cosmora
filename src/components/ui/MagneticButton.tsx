"use client"

import Link from "next/link"
import { useRef, type MouseEvent, type ReactNode } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"
import { useFinePointer, useReducedMotion } from "@/hooks/useReducedMotion"

type Props = {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: "solid" | "ghost"
  className?: string
  ariaLabel?: string
}

export function MagneticButton({
  children,
  href,
  onClick,
  variant = "solid",
  className = "",
  ariaLabel,
}: Props) {
  const reduced = useReducedMotion()
  const fine = useFinePointer()
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 })

  function move(event: MouseEvent<HTMLDivElement>) {
    if (reduced || !fine || !ref.current) return
    const box = ref.current.getBoundingClientRect()
    x.set((event.clientX - (box.left + box.width / 2)) * 0.28)
    y.set((event.clientY - (box.top + box.height / 2)) * 0.35)
    document.documentElement.dataset.cursor = "hover"
  }

  function leave() {
    x.set(0)
    y.set(0)
    document.documentElement.dataset.cursor = ""
  }

  const classes = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-colors ${
    variant === "solid"
      ? "bg-ice text-void hover:bg-white"
      : "border border-ice/30 text-paper hover:border-ice hover:bg-ice/10"
  } ${className}`

  return (
    <motion.div ref={ref} style={{ x: springX, y: springY }} onMouseMove={move} onMouseLeave={leave} className="inline-flex">
      {href ? (
        <Link href={href} className={classes} aria-label={ariaLabel} onClick={onClick}>
          {children}
        </Link>
      ) : (
        <button type="button" className={classes} aria-label={ariaLabel} onClick={onClick}>
          {children}
        </button>
      )}
    </motion.div>
  )
}
