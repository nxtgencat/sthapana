import { Link } from 'react-router'
import { useCollections } from '@/features/catalog/useCollections'
import { useQuery } from '@tanstack/react-query'
import { getAllProducts } from '@/data/repositories/products'
import { Reveal } from '@/motion/Reveal'

/** A thin gold prabhavali ring drawn as SVG, rotating on hover. */
function Halo() {
  return (
    <svg className="sanctum-halo" viewBox="0 0 240 240" aria-hidden="true" fill="none">
      <circle cx="120" cy="120" r="112" stroke="url(#halo-gold)" strokeWidth="1" opacity="0.5" />
      <circle cx="120" cy="120" r="105" stroke="url(#halo-gold)" strokeWidth="0.6" opacity="0.32" strokeDasharray="2 6" />
      {Array.from({ length: 24 }).map((_, i) => {
        const angle = (i / 24) * Math.PI * 2
        const r1 = 108
        const r2 = i % 3 === 0 ? 100 : 104
        return (
          <line
            key={i}
            x1={120 + Math.cos(angle) * r1}
            y1={120 + Math.sin(angle) * r1}
            x2={120 + Math.cos(angle) * r2}
            y2={120 + Math.sin(angle) * r2}
            stroke="url(#halo-gold)"
            strokeWidth="0.9"
            opacity="0.55"
          />
        )
      })}
      <defs>
        <linearGradient id="halo-gold" x1="120" y1="8" x2="120" y2="232" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FBE5A2" />
          <stop offset="0.5" stopColor="#D4A038" />
          <stop offset="1" stopColor="#B87E22" stopOpacity="0.4" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function SanctumMedallions() {
  const collections = useCollections()
  const products = useQuery({ queryKey: ['sanctum-pool'], queryFn: getAllProducts, staleTime: 10 * 60_000 })
  const countFor = (slug: string) => (products.data ?? []).filter((p) => p.collectionSlug === slug).length

  return (
    <section className="border-b border-hairline-light bg-white py-16 md:py-20" aria-labelledby="sanctum-heading">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <img src="/media/brand/mark.png" alt="" aria-hidden="true" className="mx-auto h-9 w-auto" />
          <h2 id="sanctum-heading" className="mt-3 font-display text-[clamp(28px,4vw,44px)] leading-[1.08] text-clay-800">
            Enter the <span className="text-kumkum-500">Sacred Sanctums</span>
          </h2>
          <p className="mx-auto mt-3 max-w-[46ch] text-[14px] leading-relaxed text-clay-600">
            Choose a sacred Prabhavali medallion below to explore its sculpted masterworks.
          </p>
        </Reveal>

        <div className="sanctum-grid mt-10 md:mt-14">
          {(collections.data ?? []).map((collection, i) => (
            <Reveal key={collection.slug} delay={i * 0.06} className="flex justify-center">
              <Link to={`/collections/${collection.slug}`} className="sanctum-portal group w-full max-w-[248px]">
                <div className="sanctum-medallion-stage">
                  <Halo />
                  <div className="sanctum-disc crimson-velvet">
                    {collection.cover ? (
                      <img src={collection.cover} alt={collection.name} loading="lazy" decoding="async" />
                    ) : null}
                    <div className="sanctum-scrim" aria-hidden="true" />
                  </div>
                  <div className="sanctum-thumbs" aria-hidden="true">
                    {collection.thumbs.slice(0, 3).map((thumb, t) => (
                      <img key={`${thumb}-${t}`} src={thumb} alt="" loading="lazy" decoding="async" />
                    ))}
                  </div>
                </div>

                <div className="max-w-[246px]">
                  <h3 className="font-display text-[clamp(18px,1.6vw,21px)] leading-tight text-clay-800 transition-colors group-hover:text-kumkum-500">
                    {collection.name}
                  </h3>
                  <p className="mt-1 line-clamp-1 text-[12.5px] text-clay-600">{collection.line}</p>
                  <span className="sanctum-pill mt-3">
                    Explore {countFor(collection.slug)} {countFor(collection.slug) === 1 ? 'piece' : 'pieces'}
                    <span className="sanctum-arrow" aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
