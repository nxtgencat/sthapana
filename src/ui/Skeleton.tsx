import { cn } from '@/lib/cn'

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn('animate-pulse rounded-[10px] bg-ink-800', className)}
      aria-hidden="true"
    />
  )
}

export function ProductCardSkeleton({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  return (
    <div className="flex flex-col gap-4">
      <Skeleton className={cn('aspect-[4/5] w-full rounded-[14px]', tone === 'light' && 'bg-sandal-200')} />
      <div className="space-y-2">
        <Skeleton className={cn('h-3.5 w-2/3', tone === 'light' && 'bg-sandal-200')} />
        <Skeleton className={cn('h-3 w-1/3', tone === 'light' && 'bg-sandal-200')} />
      </div>
    </div>
  )
}

export function SkeletonGrid({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  )
}
