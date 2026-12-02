import { cn } from '@/lib/cn'
import { Check, Minus, Plus } from 'lucide-react'

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  tone = 'dark',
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
    compact ? 'h-8 w-8' : 'h-11 w-11',
    tone === 'dark' ? 'text-bone-muted hover:text-bone' : 'text-clay-600 hover:text-clay-800',
  )
  return (
    <div
      className={cn(
        'inline-flex items-center rounded-[10px] border',
        tone === 'dark' ? 'border-hairline-dark bg-ink-900' : 'border-hairline-light bg-white',
      )}
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        className={button}
        aria-label={`Decrease ${label.toLowerCase()}`}
        onClick={() => onChange(Math.max(min - 1 < 1 ? 1 : min, value - 1))}
        disabled={value <= min}
      >
        <Minus size={15} strokeWidth={1.5} />
      </button>
      <span
        className={cn(
          'num min-w-8 text-center text-[14px] font-medium tabular-nums',
          tone === 'dark' ? 'text-bone' : 'text-clay-800',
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
        <Plus size={15} strokeWidth={1.5} />
      </button>
    </div>
  )
}

export function CheckLine({ className }: { className?: string }) {
  return <Check className={cn('size-3.5', className)} strokeWidth={2} />
}
