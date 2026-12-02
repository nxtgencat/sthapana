import { cn } from '@/lib/cn'

export function Badge({
  children,
  tone = 'neutral',
  className,
}: {
  children: React.ReactNode
  tone?: 'neutral' | 'gold' | 'sale' | 'success' | 'warning' | 'muted'
  className?: string
}) {
  const tones = {
    neutral: 'border-hairline-dark text-bone-muted',
    gold: 'border-gold-500/40 text-gold-300',
    sale: 'border-transparent bg-kumkum-700 text-bone',
    success: 'border-tulsi-700/40 bg-tulsi-700/15 text-[#9FC3A8]',
    warning: 'border-gold-500/40 bg-gold-500/10 text-gold-300',
    muted: 'border-transparent bg-ink-800 text-bone-muted',
  }
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}

export function Chip({
  active,
  onClick,
  children,
  removable,
  onRemove,
  className,
}: {
  active?: boolean
  onClick?: () => void
  children: React.ReactNode
  removable?: boolean
  onRemove?: () => void
  className?: string
}) {
  const base = cn(
    'inline-flex h-8 items-center gap-2 rounded-full border px-3.5 text-[12.5px] transition-colors duration-150',
    active
      ? 'border-gold-500/60 bg-ink-800 text-gold-300'
      : 'border-hairline-dark text-bone-muted hover:border-gold-500/35 hover:text-bone',
    className,
  )
  if (removable) {
    return (
      <span className={base}>
        {children}
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove filter ${typeof children === 'string' ? children : ''}`}
          className="grid size-4 place-items-center rounded-full text-bone-muted transition-colors hover:text-bone"
        >
          <svg viewBox="0 0 12 12" className="size-2.5" aria-hidden="true">
            <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </button>
      </span>
    )
  }
  return (
    <button type="button" onClick={onClick} aria-pressed={active} className={base}>
      {children}
    </button>
  )
}
