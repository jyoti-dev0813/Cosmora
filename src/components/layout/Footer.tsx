import Link from "next/link"
import { navLinks, site } from "@/data/navigation"

export function Footer() {
  return (
    <footer className="border-t border-ice/10 px-5 py-12 md:px-10">
      <div className="grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
        <div>
          <p className="font-display text-2xl tracking-[0.22em]">COSMORA</p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-mist">
            An educational space experience. The 3D scenes are schematics: distances and sizes are compressed so the
            universe can fit on a screen. Written figures are rounded from widely published measurements.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-5 gap-y-2 md:justify-end" aria-label="Footer">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm text-mist hover:text-ice">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.22em] text-stellar">{site.credit}</p>
    </footer>
  )
}
