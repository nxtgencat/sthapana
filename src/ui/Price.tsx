import { cn } from '@/lib/cn'
import { formatMoney } from '@/lib/money'

export interface PriceProps {
  paise: number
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

export function Price({ paise, suffix, size = 'md', tone = 'light', className }: PriceProps) {
  return (
    <span className={cn('num inline-flex items-baseline gap-2', sizes[size], className)}>
      <span className={cn('font-semibold', tone === 'dark' ? 'text-white' : 'text-clay-800')}>
        {formatMoney(paise)}
      </span>
      {suffix ? (
        <span className={cn('text-[0.76em]', tone === 'dark' ? 'text-white/70' : 'text-clay-600')}>{suffix}</span>
      ) : null}
    </span>
  )
}
