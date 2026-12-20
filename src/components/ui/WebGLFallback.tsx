export function WebGLFallback() {
  return (
    <div className="fallback-sky grid h-full w-full place-items-center px-6 text-center" role="img" aria-label="WebGL scene unavailable">
      <div className="max-w-md">
        <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-ice">Observatory offline</p>
        <p className="mt-4 font-display text-3xl text-paper">This browser cannot start the 3D sky.</p>
        <p className="mt-3 text-sm leading-relaxed text-mist">
          The maps, missions, and written discoveries still open. The live scenes need WebGL.
        </p>
      </div>
    </div>
  )
}
