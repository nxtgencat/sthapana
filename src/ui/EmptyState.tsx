import { cn } from '@/lib/cn'
import { Button } from './Button'

export function EmptyState({
  title,
  body,
  action,
  secondary,
  tone = 'light',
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
        tone === 'dark' ? 'border-white/15 bg-white/5' : 'border-hairline-light bg-white',
        className,
      )}
    >
      {icon ? <div className={cn(tone === 'dark' ? 'text-gold-300' : 'text-kumkum-500')}>{icon}</div> : null}
      <div className="max-w-md space-y-2">
        <h3 className={cn('font-display text-[21px] leading-tight', tone === 'dark' ? 'text-white' : 'text-clay-800')}>
          {title}
        </h3>
        <p className={cn('text-[13.5px] leading-relaxed', tone === 'dark' ? 'text-white/75' : 'text-clay-600')}>
          {body}
        </p>
      </div>
      {action || secondary ? (
        <div className="mt-1 flex flex-wrap gap-3">
          {action ? (
            <Button variant={tone === 'dark' ? 'outline' : 'light'} size="sm" onClick={action.onClick}>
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
  tone = 'light',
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
        tone === 'dark' ? 'border-white/15 bg-white/5' : 'border-hairline-light bg-white',
      )}
      role="alert"
    >
      <h3 className={cn('font-display text-[21px]', tone === 'dark' ? 'text-white' : 'text-clay-800')}>{title}</h3>
      <p className={cn('mt-2 max-w-md text-[13.5px]', tone === 'dark' ? 'text-white/75' : 'text-clay-600')}>{body}</p>
      {onRetry ? (
        <Button className="mt-5" variant={tone === 'dark' ? 'outline' : 'light-outline'} size="sm" onClick={onRetry}>
          Try again
        </Button>
      ) : null}
    </div>
  )
}
