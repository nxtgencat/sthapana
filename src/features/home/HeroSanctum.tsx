import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import { useHeroProducts } from '@/features/catalog/queries'
import { formatMoney } from '@/lib/money'

/**
 * Hero: the reference's editorial layout on the crimson velvet, with the real sculpture
 * cutout. No canvas, so first paint is instant.
 */
export function HeroSanctum() {
  const { data: hero = [] } = useHeroProducts()
  const [index, setIndex] = useState(0)
  const active = hero[index] ?? hero[0]

  useEffect(() => {
    if (hero.length < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setIndex((i) => (i + 1) % hero.length), 6500)
    return () => clearInterval(t)
  }, [hero.length])

  return (
    <section
      className="crimson-velvet relative isolate min-h-[calc(100svh-108px)] overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <div className="container-page relative z-10 grid min-h-[calc(100svh-108px)] grid-cols-1 items-center gap-6 pb-20 pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-4 lg:pb-14">
        <div className="max-w-[34rem]">
          <p className="mb-4 flex items-center gap-3 text-[12px] font-medium text-white/85">
            <span className="inline-block h-px w-8 bg-gold-300/60" aria-hidden="true" />
            A living tradition, made by hand
          </p>

          <h1
            id="hero-heading"
            className="font-display text-[clamp(38px,5.6vw,76px)] leading-[1.04] text-white"
          >
            Where divinity
            <br />
            meets{' '}
            <span className="text-gold-300 italic">art.</span>
          </h1>

          <p className="mt-5 max-w-[38ch] text-[15px] leading-[1.75] text-white/85">
            Sacred sculptures inspired by Indian mythology, temple architecture and timeless
            traditions. Printed with fine temple detail, finished by hand.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link
              to="/shop"
              className="inline-flex h-12 items-center gap-4 rounded-[2px] bg-saffron-500 px-6 text-[12px] font-semibold text-clay-800 transition-colors duration-200 hover:bg-ember-400"
            >
              Explore collection
              <ArrowUpRight size={15} strokeWidth={2} />
            </Link>
            <Link
              to="/craft"
              className="group inline-flex items-center gap-3 text-[12px] font-semibold text-white/90 transition-colors hover:text-gold-300"
            >
              Our story
              <ArrowRight
                size={15}
                strokeWidth={2}
                className="text-gold-300/90 transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        <div className="relative h-[42svh] min-h-[260px] sm:h-[52svh] lg:h-full lg:min-h-[520px]">
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-velvet-glow)_30%,transparent),transparent_68%)] blur-2xl"
            aria-hidden="true"
          />
          {active ? (
            <Link
              to={`/product/${active.slug}`}
              className="group absolute inset-0 grid place-items-center"
              aria-label={`${active.name}, ${formatMoney(active.pricePaise)}`}
            >
              <img
                key={active.id}
                src={active.cutout ?? active.image ?? ''}
                alt={active.name}
                className="h-[92%] w-auto max-w-full object-contain drop-shadow-[0_26px_38px_var(--color-velvet-ink)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
              />
            </Link>
          ) : null}

          {active ? (
            <div className="absolute right-0 top-0 text-right">
              <p className="font-display text-[15px] text-white">{active.name}</p>
              <p className="num mt-0.5 text-[12.5px] text-white/75">{formatMoney(active.pricePaise)}</p>
            </div>
          ) : null}
        </div>
      </div>

      <div className="container-page pointer-events-none absolute inset-x-0 bottom-6 z-10">
        <div className="flex items-center gap-2.5 text-[11.5px] text-white/70">
          <span className="num text-gold-300">{String(Math.min(index + 1, hero.length)).padStart(2, '0')}</span>
          <span aria-hidden="true">/</span>
          <span className="num">{String(Math.max(hero.length, 1)).padStart(2, '0')}</span>
          <span className="mx-1 hidden h-px w-10 bg-white/30 sm:block" aria-hidden="true" />
          <span className="hidden sm:inline">The art of the sacred</span>
        </div>
      </div>

      {hero.length > 1 ? (
        <div className="absolute bottom-6 right-5 z-20 flex gap-1.5 md:right-10">
          {hero.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show ${p.name}`}
              aria-current={i === index}
              className={
                i === index
                  ? 'h-[3px] w-6 rounded-full bg-gold-300 transition-[inline-size] duration-300'
                  : 'h-[3px] w-3 rounded-full bg-white/35 transition-[inline-size] duration-300 hover:bg-white/60'
              }
            />
          ))}
        </div>
      ) : null}
    </section>
  )
}
