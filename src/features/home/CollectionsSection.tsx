import { Link } from 'react-router'
import { useCollections } from '@/features/catalog/useCollections'
import { Silhouette } from '@/ui/Placeholder'
import { Skeleton } from '@/ui/Skeleton'
import { Reveal } from '@/motion/Reveal'
import { cn } from '@/lib/cn'

const spans: Record<string, string> = {
  wide: 'sm:col-span-2 lg:col-span-7 lg:row-span-1 aspect-[16/10] lg:aspect-[16/9]',
  tall: 'sm:col-span-1 lg:col-span-5 lg:row-span-2 aspect-[4/5] lg:aspect-auto',
  standard: 'sm:col-span-1 lg:col-span-3 aspect-[4/5] lg:aspect-[4/5]',
}

export function CollectionsSection() {
  const { data, isLoading } = useCollections()
  return (
    <section className="relative bg-ink-950 py-20 md:py-28 xl:py-36" aria-labelledby="collections-heading">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <h2
              id="collections-heading"
              className="max-w-[22ch] font-display text-[clamp(28px,4vw,50px)] leading-[1.05] text-bone"
            >
              Every object has one place it belongs.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              to="/shop"
              className="group inline-flex items-center gap-2 text-[13px] text-bone-muted transition-colors hover:text-bone"
            >
              <span className="border-b border-hairline-dark pb-0.5 group-hover:border-gold-500/50">
                All objects
              </span>
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-12 lg:gap-4">
          {isLoading
            ? Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className={cn('w-full rounded-[14px]', spans[i === 1 ? 'tall' : 'standard'])} />
              ))
            : (data ?? []).map((collection, index) => (
                <Link
                  key={collection.slug}
                  to={`/collections/${collection.slug}`}
                  className={cn(
                    'group relative isolate overflow-hidden rounded-[14px] border border-hairline-dark bg-ink-900',
                    spans[collection.span],
                    collection.span === 'standard' && 'sm:last:col-span-2 lg:last:col-span-3',
                  )}
                  style={{ minHeight: collection.span === 'tall' ? undefined : undefined }}
                >
                  <div className="ember-glow absolute inset-0 opacity-55 transition-opacity duration-700 group-hover:opacity-90" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/10 to-transparent" />
                  <div className="absolute inset-0 grid place-items-center">
                    <div className="h-[62%] w-[44%] max-w-[200px] transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 group-hover:scale-[1.03]">
                      <Silhouette kind={collection.silhouette} />
                    </div>
                  </div>
                  <div className="relative flex h-full flex-col justify-end p-5 md:p-6">
                    <span className="num text-[11.5px] text-gold-500">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-1 font-display text-[clamp(20px,2.4vw,28px)] leading-tight text-bone">
                      {collection.name}
                    </h3>
          <p className="mt-1 max-w-[28ch] text-[12.5px] leading-snug text-bone-muted">{collection.line}</p>
                  </div>
                  <span className="pointer-events-none absolute inset-x-5 bottom-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-gold-300/70 to-transparent transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
                </Link>
              ))}
        </div>
      </div>
    </section>
  )
}
