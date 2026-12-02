import { cn } from '@/lib/cn'

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  tone = 'light',
  label = 'Quantity',
  compact,
}: {
  value: number
  onChange: (next: number) => void
  min?: number
  max?: number
  tone?: 'dark' | 'light'
  label?: string
  compact?: boolean
}) {
  const button = cn(
    'grid place-items-center transition-colors duration-150 disabled:opacity-30',
    compact ? 'size-8' : 'size-11',
    tone === 'dark' ? 'text-white/75 hover:text-white' : 'text-clay-600 hover:text-clay-800',
  )
  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full border bg-white',
        tone === 'dark' ? 'border-white/20 bg-white/5' : 'border-hairline-light',
      )}
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        className={button}
        aria-label={`Decrease ${label.toLowerCase()}`}
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
      >
        <svg viewBox="0 0 14 14" className="size-3.5" aria-hidden="true">
          <path d="M3 7h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </button>
      <span
        className={cn(
          'num min-w-7 text-center text-[13.5px] font-semibold tabular-nums',
          tone === 'dark' ? 'text-white' : 'text-clay-800',
        )}
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        className={button}
        aria-label={`Increase ${label.toLowerCase()}`}
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
      >
        <svg viewBox="0 0 14 14" className="size-3.5" aria-hidden="true">
          <path d="M7 3v8M3 7h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  )
}
