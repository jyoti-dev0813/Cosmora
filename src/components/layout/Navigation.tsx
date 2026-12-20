"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { useLenis } from "lenis/react"
import { navLinks } from "@/data/navigation"

export function Navigation() {
  const pathname = usePathname()
  const lenis = useLenis()
  const [menuPath, setMenuPath] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const open = menuPath === pathname
  const menuRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const closeButton = buttonRef.current
    lenis?.stop()
    const menu = menuRef.current
    const focusable = () => Array.from(menu?.querySelectorAll<HTMLElement>("a, button") ?? [])
    focusable()[0]?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuPath(null)
      if (event.key !== "Tab") return
      const items = focusable()
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = previous
      lenis?.start()
      window.removeEventListener("keydown", onKey)
      closeButton?.focus()
    }
  }, [open, lenis])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors ${scrolled || open ? "bg-ink/80 backdrop-blur-xl" : ""}`}
      >
        <div className="flex items-center justify-between px-5 py-4 md:px-8">
          <Link href="/" className="font-display text-sm tracking-[0.28em] text-paper">
            COSMORA
          </Link>
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
            {navLinks.map((link) => {
              const active = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`text-sm ${active ? "text-ice" : "text-mist hover:text-paper"}`}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>
          <button
            ref={buttonRef}
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-ice/25 text-ice lg:hidden"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setMenuPath(open ? null : pathname)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </header>
      {open ? (
        <div
          ref={menuRef}
          id="site-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-40 flex flex-col justify-end bg-void/95 px-6 pt-28 pb-12 backdrop-blur-xl"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-ice">Observatory index</p>
          <nav className="mt-6 grid gap-2" aria-label="Mobile">
            {navLinks.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-display text-4xl text-paper md:text-6xl"
                aria-current={pathname === link.href ? "page" : undefined}
              >
                <span className="mr-4 font-mono text-sm tracking-[0.2em] text-mist">0{index + 1}</span>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </>
  )
}
