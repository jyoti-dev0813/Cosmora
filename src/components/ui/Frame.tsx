import type { ReactNode } from "react"

export function Frame({
  children,
  className = "",
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className={`glass relative ${className}`}>
      <span className="pointer-events-none absolute top-2 left-2 h-3 w-3 border-t border-l border-ice/70" />
      <span className="pointer-events-none absolute top-2 right-2 h-3 w-3 border-t border-r border-ice/70" />
      <span className="pointer-events-none absolute bottom-2 left-2 h-3 w-3 border-b border-l border-ice/70" />
      <span className="pointer-events-none absolute right-2 bottom-2 h-3 w-3 border-r border-b border-ice/70" />
      {children}
    </div>
  )
}
