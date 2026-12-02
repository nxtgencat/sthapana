import { Link } from 'react-router'
import { brand } from '@/data/brand'
import { cn } from '@/lib/cn'

/**
 * The real Srishti Artlier wordmark. The gold script sits on the header's light bar and
 * on the crimson footer; both give it enough ground contrast.
 */
export function Wordmark({
  className,
  size = 'md',
}: {
  className?: string
  size?: 'sm' | 'md' | 'lg'
}) {
  const heights = { sm: 'h-7', md: 'h-8', lg: 'h-11 md:h-12' }
  return (
    <Link to="/" className={cn('group inline-flex items-center', className)} aria-label={`${brand.name}, home`}>
      <img
        src="/media/brand/wordmark.png"
        alt={brand.name}
        className={cn(heights[size], 'w-auto transition-opacity duration-200 group-hover:opacity-80')}
        width={280}
        height={96}
      />
    </Link>
  )
}

export function BrandMark({ className }: { className?: string }) {
  return <img src="/media/brand/mark.png" alt="" aria-hidden="true" className={cn('h-8 w-auto', className)} />
}
