import { cn } from '@/lib/cn'
import { formatMoney } from '@/lib/money'

export interface PriceProps {
  paise: number
  compareAtPaise?: number | null
  suffix?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  tone?: 'dark' | 'light'
  className?: string
}

const sizes = {
  sm: 'text-[13px]',
  md: 'text-[15px]',
  lg: 'text-[20px]',
  xl: 'text-[28px] md:text-[32px]',
}

export function Price({ paise, compareAtPaise, suffix, size = 'md', tone = 'dark', className }: PriceProps) {
  const showCompare = compareAtPaise && compareAtPaise > paise
  return (
    <span className={cn('num inline-flex items-baseline gap-2.5', sizes[size], className)}>
      <span className={cn('font-medium', tone === 'dark' ? 'text-bone' : 'text-clay-800')}>
        {formatMoney(paise)}
      </span>
      {showCompare ? (
        <span
          className={cn(
            'text-[0.78em] line-through',
            tone === 'dark' ? 'text-bone-muted/80' : 'text-clay-600',
          )}
        >
          {formatMoney(compareAtPaise)}
        </span>
      ) : null}
      {suffix ? (
        <span className={cn('text-[0.72em]', tone === 'dark' ? 'text-bone-muted' : 'text-clay-600')}>{suffix}</span>
      ) : null}
    </span>
  )
}
