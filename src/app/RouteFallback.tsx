export function RouteFallback() {
  return (
    <div className="flex min-h-[70svh] items-center justify-center bg-ink-950" aria-busy="true" aria-live="polite">
      <div className="flex flex-col items-center gap-4">
        <div className="relative size-12">
          <div className="absolute inset-0 rounded-full border border-hairline-dark" />
          <div className="absolute inset-0 motion-safe:animate-spin rounded-full border-t border-gold-500/70" style={{ animationDuration: '1.6s' }} />
        </div>
        <p className="text-[11px] text-bone-muted">Loading</p>
      </div>
    </div>
  )
}
