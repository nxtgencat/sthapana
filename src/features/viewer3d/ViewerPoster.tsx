import type { ProceduralKind } from '@/data/schemas'
import { Silhouette } from '@/ui/Placeholder'
import { cn } from '@/lib/cn'

/**
 * Static poster shown before the 3D chunk loads, on low-end devices, with
 * reduced motion, or if WebGL fails. Correct aspect ratio so there is no shift.
 */
export function ViewerPoster({
  kind,
  name,
  sizeInches,
  note,
  className,
}: {
  kind: ProceduralKind
  name: string
  sizeInches: number
  note?: string
  className?: string
}) {
  return (
    <div className={cn('relative flex aspect-square w-full items-center justify-center overflow-hidden', className)}>
      <div className="ember-glow absolute inset-0" aria-hidden="true" />
      <div className="vignette absolute inset-0" aria-hidden="true" />
      <div
        className="relative z-[2]"
        style={{ height: `${Math.min(72, 34 + sizeInches * 2.6)}%`, width: '52%' }}
      >
        <Silhouette kind={kind} />
      </div>
      <div
        className="absolute bottom-[16%] z-[1] h-[7px] w-[46%] rounded-[50%] bg-black/50 blur-[6px]"
        aria-hidden="true"
      />
      <p className="absolute bottom-4 left-4 z-[2] text-[11px] text-bone-muted/80">
        {name}
      </p>
      {note ? (
        <p className="absolute inset-x-4 bottom-10 z-[2] max-w-[34ch] text-[12px] leading-snug text-bone-muted">
          {note}
        </p>
      ) : null}
    </div>
  )
}
