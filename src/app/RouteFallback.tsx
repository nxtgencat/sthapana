/**
 * Route-level fallback for a lazy page. Shaped like the boot screen in index.html so a
 * slow chunk looks like the same opening rather than a different loading style.
 */
export function RouteFallback() {
  return (
    <div
      className="flex min-h-[70svh] items-center justify-center bg-white"
      aria-busy="true"
      aria-live="polite"
    >
      <div className="flex flex-col items-center gap-5">
        <img
          src="/media/brand/mark.png"
          alt=""
          aria-hidden="true"
          className="h-14 w-auto motion-safe:animate-[boot-breathe_1.8s_ease-in-out_infinite]"
        />
        <div className="relative h-px w-[132px] overflow-hidden rounded-full bg-hairline-light">
          <span className="boot-rule-sweep absolute inset-y-0 left-0 w-2/5 rounded-full bg-[linear-gradient(90deg,transparent,var(--color-gold-500)_35%,var(--color-gold-700)_70%,transparent)] motion-safe:animate-[boot-sweep_1.25s_cubic-bezier(0.45,0,0.55,1)_infinite] motion-reduce:w-full motion-reduce:opacity-50" />
        </div>
        <p className="font-display text-[12px] uppercase tracking-[0.32em] text-clay-600">Srishti Artlier</p>
      </div>
    </div>
  )
}
