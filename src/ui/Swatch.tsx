import { cn } from '@/lib/cn'
import type { FinishId } from '@/data/schemas'
import { finishLabel, finishSwatch } from '@/three/materials'

export function Swatch({
  finish,
  active,
  onClick,
  size = 'md',
}: {
  finish: FinishId
  active: boolean
  onClick: () => void
  size?: 'sm' | 'md'
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-label={`Finish: ${finishLabel(finish)}`}
      className="group flex flex-col items-center gap-2"
    >
      <span
        className={cn(
          'relative grid place-items-center rounded-full transition-[box-shadow,transform] duration-200',
          size === 'md' ? 'size-9' : 'size-7',
          active
            ? 'shadow-[0_0_0_1px_rgba(228,201,138,0.9),0_0_0_4px_rgba(14,9,7,1),0_0_0_5px_rgba(228,201,138,0.35)]'
            : 'shadow-[0_0_0_1px_rgba(228,201,138,0.18)] group-hover:shadow-[0_0_0_1px_rgba(228,201,138,0.5)]',
        )}
        style={{
          background: `radial-gradient(circle at 34% 28%, ${finishSwatch[finish]} 0%, ${finishSwatch[finish]} 46%, rgba(0,0,0,0.35) 100%)`,
        }}
      >
        <span
          className="absolute inset-[3px] rounded-full opacity-60"
          style={{
            background: `linear-gradient(150deg, rgba(255,255,255,0.28), transparent 45%, rgba(0,0,0,0.28))`,
          }}
          aria-hidden="true"
        />
      </span>
      <span
        className={cn(
          'text-[11px] leading-none transition-colors',
          active ? 'text-bone' : 'text-bone-muted/80 group-hover:text-bone-muted',
        )}
      >
        {finishLabel(finish).split(' ')[0]}
      </span>
    </button>
  )
}
