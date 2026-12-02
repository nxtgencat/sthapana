import { Link } from 'react-router'
import type { Collection } from '@/data/schemas'
import { cn } from '@/lib/cn'

export function CollectionCard({ collection, compact }: { collection: Collection; compact?: boolean }) {
  if (compact) {
    return (
      <Link
        to={`/collections/${collection.slug}`}
        className="inline-flex items-center gap-2 rounded-full border border-hairline-light px-3 py-1.5 text-[12px] text-clay-600 transition-colors hover:border-kumkum-500/40 hover:text-clay-800"
      >
        {collection.name}
      </Link>
    )
  }
  return (
    <Link
      to={`/collections/${collection.slug}`}
      className={cn('group relative isolate flex min-h-[240px] flex-col justify-end overflow-hidden rounded-[14px] border border-hairline-light')}
    >
      {collection.cover ? (
        <img
          src={collection.cover}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      ) : (
        <div className="crimson-velvet absolute inset-0" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-velvet-ink/85 via-velvet-ink/25 to-transparent" />
      <div className="relative p-5">
        <h3 className="font-display text-[20px] text-white">{collection.name}</h3>
        <p className="mt-1 text-[12px] text-white/80">{collection.line}</p>
      </div>
    </Link>
  )
}
