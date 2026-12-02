import { cn } from '@/lib/cn'

export interface TimelineStep {
  status: string
  label: string
  done: boolean
  at: string | null
}

const labels: Record<string, string> = {
  placed: 'Placed',
  finishing: 'Finishing',
  packed: 'Packed',
  dispatched: 'Dispatched',
  delivered: 'Delivered',
}

export function StatusTimeline({ steps, tone = 'dark' }: { steps: TimelineStep[]; tone?: 'dark' | 'light' }) {
  return (
    <ol className="flex flex-col gap-0">
      {steps.map((step, i) => {
        const last = i === steps.length - 1
        return (
          <li key={step.status} className="relative flex gap-3 pb-5 last:pb-0">
            {!last ? (
              <span
                className={cn(
                  'absolute left-[6px] top-3 h-full w-px',
                  step.done
                    ? tone === 'dark'
                      ? 'bg-gold-500/40'
                      : 'bg-gold-700/30'
                    : tone === 'dark'
                      ? 'bg-hairline-dark'
                      : 'bg-hairline-light',
                )}
                aria-hidden="true"
              />
            ) : null}
            <span
              className={cn(
                'relative z-[1] mt-1 size-[13px] shrink-0 rounded-full border',
                step.done
                  ? tone === 'dark'
                    ? 'border-gold-500/70 bg-gold-500/25'
                    : 'border-gold-700/60 bg-gold-700/15'
                  : tone === 'dark'
                    ? 'border-hairline-dark bg-ink-950'
                    : 'border-hairline-light bg-sandal-50',
              )}
              aria-hidden="true"
            >
              {step.done ? (
                <span
                  className={cn(
                    'absolute inset-[3px] rounded-full',
                    tone === 'dark' ? 'bg-gold-300' : 'bg-gold-700',
                  )}
                />
              ) : null}
            </span>
            <div className="-mt-0.5">
              <p
                className={cn(
                  'text-[13px]',
                  step.done
                    ? tone === 'dark'
                      ? 'text-bone'
                      : 'text-clay-800'
                    : tone === 'dark'
                      ? 'text-bone-muted/80'
                      : 'text-clay-600',
                )}
              >
                {labels[step.status] ?? step.label}
              </p>
              {step.done && step.at ? (
                <p className={cn('num text-[11px]', tone === 'dark' ? 'text-bone-muted/80' : 'text-clay-600')}>
                  {new Date(step.at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                </p>
              ) : null}
            </div>
          </li>
        )
      })}
    </ol>
  )
}

export function StatusTimelineCompact({ steps, tone = 'light' }: { steps: TimelineStep[]; tone?: 'dark' | 'light' }) {
  const currentIndex = steps.reduce((last, step, i) => (step.done ? i : last), 0)
  const current = steps[currentIndex]
  return (
    <div>
      <div className="flex items-center gap-1.5">
        {steps.map((step, i) => (
          <span
            key={step.status}
            className={cn(
              'h-[3px] flex-1 rounded-full',
              i <= currentIndex
                ? tone === 'dark'
                  ? 'bg-gold-500/70'
                  : 'bg-gold-700/60'
                : tone === 'dark'
                  ? 'bg-hairline-dark'
                  : 'bg-hairline-light',
            )}
            aria-hidden="true"
          />
        ))}
      </div>
      {current ? (
        <p className={cn('mt-2 text-[11.5px]', tone === 'dark' ? 'text-bone-muted' : 'text-clay-600')}>
          {labels[current.status] ?? current.label}
        </p>
      ) : null}
    </div>
  )
}
