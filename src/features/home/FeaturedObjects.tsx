import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import type { Product } from '@/data/schemas'
import { getFeatured } from '@/data/repositories/products'
import { ProductCard } from '@/features/catalog/ProductCard'
import { ProductCardSkeleton } from '@/ui/Skeleton'
import { Reveal } from '@/motion/Reveal'

export function FeaturedObjects({ onQuickAdd }: { onQuickAdd?: (p: Product) => void }) {
  const { data, isLoading } = useQuery({
    queryKey: ['featured', 4],
    queryFn: () => getFeatured(4),
    staleTime: 5 * 60_000,
  })

  return (
    <section className="bg-sandal-50 py-16 md:py-20" aria-labelledby="featured-heading">
      <div className="container-page">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="featured-heading"
              className="max-w-[20ch] font-display text-[clamp(28px,3.6vw,42px)] leading-[1.1] text-clay-800"
            >
              Divine temple art, sculpted for your home.
            </h2>
            <p className="mt-3 max-w-[52ch] text-[14px] leading-relaxed text-clay-600">
              Twelve signature pieces, printed with fine crown and ornament detail.
            </p>
          </div>
          <Link
            to="/shop"
            className="group inline-flex items-center gap-2 text-[13px] font-medium text-kumkum-500 transition-colors hover:text-kumkum-700"
          >
            Shop all
            <ArrowRight size={14} strokeWidth={2} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Reveal>

        <div className="mt-9 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
          {isLoading
            ? Array.from({ length: 4 }).map((_, i) => <ProductCardSkeleton key={i} tone="light" />)
            : (data ?? []).map((product, i) => (
                <Reveal key={product.id} delay={i * 0.05}>
                  <ProductCard product={product} onQuickAdd={onQuickAdd} />
                </Reveal>
              ))}
        </div>
      </div>
    </section>
  )
}
