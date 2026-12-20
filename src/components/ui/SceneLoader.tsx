"use client"

export function SceneLoader({
  label = "Calibrating telescope",
  align = "center",
}: {
  label?: string
  align?: "center" | "bottom"
}) {
  return (
    <div
      className={`grid h-full w-full ${align === "bottom" ? "items-end justify-center bg-transparent pb-8" : "place-items-center bg-void"}`}
      role="status"
    >
      <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-ice">
        <span className="loader-ring" aria-hidden />
        {label}
      </div>
    </div>
  )
}
