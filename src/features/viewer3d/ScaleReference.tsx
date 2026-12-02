/**
 * A 2D scale overlay at true relative size: the dial is drawn at the object's
 * real height beside a simple hand reference. It is a guide, not a measurement.
 */
export function ScaleReference({
  sizeInches,
  dimensions,
}: {
  sizeInches: number
  dimensions: string
}) {
  const px = Math.min(300, sizeInches * 18)
  return (
    <div
      className="pointer-events-none absolute inset-y-0 right-0 z-20 flex w-[38%] min-w-[132px] flex-col justify-between border-l border-hairline-dark bg-ink-950/55 p-4 backdrop-blur-[1px]"
      aria-hidden="true"
    >
      <div className="flex items-baseline justify-between text-[11px] text-bone-muted">
        <span>Scale</span>
        <span className="num">{sizeInches}&quot;</span>
      </div>
      <div className="relative my-2 flex flex-1 items-end justify-center">
        <div className="flex flex-col items-center gap-1.5" style={{ height: `${px}px`, maxHeight: '78%' }}>
          <div className="relative flex-1 border-l border-r border-t border-gold-500/40">
            {[0.25, 0.5, 0.75].map((t) => (
              <div
                key={t}
                className="absolute inset-x-0 h-px bg-gold-500/20"
                style={{ top: `${t * 100}%` }}
              />
            ))}
          </div>
          <span className="num text-[11px] text-gold-300/80">{dimensions}</span>
        </div>
      </div>
      <p className="text-[12px] leading-snug text-bone-muted/80">
        Shown at true relative size on a typical screen. Handle with both hands.
      </p>
    </div>
  )
}

function ViewerControlsHint() {
  return (
    <p className="pointer-events-none max-w-[18ch] text-[12px] leading-snug text-bone-muted/80">
      Drag to turn
    </p>
  )
}

export { ViewerControlsHint }
