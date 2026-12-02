import { Link } from 'react-router'
import type { Collection } from '@/data/schemas'
import { Silhouette } from '@/ui/Placeholder'
import { cn } from '@/lib/cn'

export function CollectionCard({ collection, compact }: { collection: Collection; compact?: boolean }) {
  if (compact) {
    return (
      <Link
        to={`/collections/${collection.slug}`}
        className="inline-flex items-center gap-2 rounded-full border border-hairline-dark px-3 py-1.5 text-[12px] text-bone-muted transition-colors hover:border-gold-500/40 hover:text-bone"
      >
        <span className="size-4">
          <Silhouette kind={collection.silhouette} />
        </span>
        {collection.name}
      </Link>
    )
  }
  return (
    <Link
      to={`/collections/${collection.slug}`}
      className={cn(
        'group relative isolate flex min-h-[260px] flex-col justify-end overflow-hidden rounded-[14px] border border-hairline-dark bg-ink-900 p-5',
      )}
    >
      <div className="ember-glow absolute inset-0 opacity-50 transition-opacity duration-500 group-hover:opacity-90" />
      <div className="absolute inset-0 grid place-items-center">
        <div className="h-[58%] w-[38%] transition-transform duration-700 group-hover:-translate-y-1">
          <Silhouette kind={collection.silhouette} />
        </div>
      </div>
      <div className="relative">
        <h3 className="font-display text-[20px] text-bone">{collection.name}</h3>
        <p className="mt-1 text-[12px] text-bone-muted">{collection.line}</p>
      </div>
    </Link>
  )
}
