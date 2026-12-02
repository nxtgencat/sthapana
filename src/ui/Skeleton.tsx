import { cn } from '@/lib/cn'

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('animate-pulse rounded-[10px] bg-sandal-200', className)} aria-hidden="true" />
}

export function ProductCardSkeleton({ tone = 'light' }: { tone?: 'dark' | 'light' }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-[14px] border border-hairline-light bg-white">
      <Skeleton className={cn('aspect-square w-full rounded-none', tone === 'dark' && 'bg-white/10')} />
      <div className="space-y-2 p-3.5">
        <Skeleton className="h-3.5 w-2/3" />
        <Skeleton className="h-3 w-1/3" />
      </div>
    </div>
  )
}

export function SkeletonGrid({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-5 xl:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  )
}
