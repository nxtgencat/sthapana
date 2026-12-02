import { Link } from 'react-router'
import { cn } from '@/lib/cn'

export function Wordmark({ className, size = 'md' }: { className?: string; size?: 'sm' | 'md' | 'lg' }) {
  const sizes = {
    sm: 'text-[19px]',
    md: 'text-[22px]',
    lg: 'text-[clamp(28px,4vw,40px)]',
  }
  return (
    <Link to="/" className={cn('group inline-flex items-baseline gap-2.5', className)} aria-label="Sthapana, home">
      <span
        className={cn(
          'font-display leading-none text-bone transition-colors duration-300 group-hover:text-gold-300',
          sizes[size],
        )}
      >
        Sthapana
      </span>
      <span lang="hi" className="font-deva text-[12px] leading-none text-gold-500/70">
        स्थापना
      </span>
    </Link>
  )
}
