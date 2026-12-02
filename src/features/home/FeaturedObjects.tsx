import { useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router'
import { getFeatured } from '@/data/repositories/products'
import { ProductCard } from '@/features/catalog/ProductCard'
import { ProductCardSkeleton } from '@/ui/Skeleton'
import { Reveal } from '@/motion/Reveal'
import { useReducedMotion } from '@/motion/useReducedMotion'

export function FeaturedObjects({ onQuickAdd }: { onQuickAdd?: (p: import('@/data/schemas').Product) => void }) {
  const reduced = useReducedMotion()
  const { data, isLoading } = useQuery({
    queryKey: ['featured', 4],
    queryFn: () => getFeatured(4),
    staleTime: 5 * 60_000,
  })

  useEffect(() => {
    if (!reduced) return
  }, [reduced])

  return (
    <section className="bg-ink-950 py-20 md:py-28 xl:py-32" aria-labelledby="featured-heading">
      <div className="container-page">
        <Reveal className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <h2
              id="featured-heading"
              className="max-w-[20ch] font-display text-[clamp(28px,4vw,48px)] leading-[1.06] text-bone"
            >
              Four that leave the studio first.
            </h2>
          </div>
          <Link
            to="/shop"
            className="group inline-flex items-center gap-2 text-[13px] text-bone-muted transition-colors hover:text-bone"
          >
            <span className="border-b border-hairline-dark pb-0.5 group-hover:border-gold-500/50">View all</span>
          </Link>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4 lg:gap-x-6">
          {isLoading
            ? Array.from({ length: 4 }).map((_, i) => <ProductCardSkeleton key={i} />)
            : (data ?? []).map((product, i) => (
                <Reveal key={product.id} delay={i * 0.06}>
                  <ProductCard product={product} onQuickAdd={onQuickAdd} priority={i === 0} />
                </Reveal>
              ))}
        </div>
      </div>
    </section>
  )
}
