import { cn } from '@/lib/cn'
import { Button } from './Button'

export function EmptyState({
  title,
  body,
  action,
  secondary,
  tone = 'dark',
  icon,
  className,
}: {
  title: string
  body: string
  action?: { label: string; onClick: () => void }
  secondary?: { label: string; onClick: () => void }
  tone?: 'dark' | 'light'
  icon?: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'flex flex-col items-start gap-4 rounded-[14px] border p-8 md:p-10',
        tone === 'dark' ? 'border-hairline-dark bg-ink-900/60' : 'border-hairline-light bg-sandal-100/60',
        className,
      )}
    >
      {icon ? <div className={cn(tone === 'dark' ? 'text-gold-500/70' : 'text-gold-700/70')}>{icon}</div> : null}
      <div className="max-w-md space-y-2">
        <h3 className={cn('font-display text-[22px] leading-tight', tone === 'dark' ? 'text-bone' : 'text-clay-800')}>
          {title}
        </h3>
        <p className={cn('text-[14px] leading-relaxed', tone === 'dark' ? 'text-bone-muted' : 'text-clay-600')}>{body}</p>
      </div>
      {action || secondary ? (
        <div className="mt-1 flex flex-wrap gap-3">
          {action ? (
            <Button variant={tone === 'dark' ? 'primary' : 'light'} size="sm" onClick={action.onClick}>
              {action.label}
            </Button>
          ) : null}
          {secondary ? (
            <Button variant={tone === 'dark' ? 'outline' : 'light-outline'} size="sm" onClick={secondary.onClick}>
              {secondary.label}
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}

export function ErrorState({
  title = 'Something did not load',
  body = 'The catalogue is temporarily unavailable. Please try again.',
  onRetry,
  tone = 'dark',
}: {
  title?: string
  body?: string
  onRetry?: () => void
  tone?: 'dark' | 'light'
}) {
  return (
    <div
      className={cn(
        'rounded-[14px] border p-8 md:p-10',
        tone === 'dark' ? 'border-hairline-dark bg-ink-900/60' : 'border-hairline-light bg-sandal-100/60',
      )}
      role="alert"
    >
      <h3 className={cn('font-display text-[22px]', tone === 'dark' ? 'text-bone' : 'text-clay-800')}>{title}</h3>
      <p className={cn('mt-2 max-w-md text-[14px]', tone === 'dark' ? 'text-bone-muted' : 'text-clay-600')}>{body}</p>
      {onRetry ? (
        <Button className="mt-5" variant={tone === 'dark' ? 'outline' : 'light-outline'} size="sm" onClick={onRetry}>
          Try again
        </Button>
      ) : null}
    </div>
  )
}
