import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import { useHeroProducts } from '@/features/catalog/queries'
import { formatMoney } from '@/lib/money'

/**
 * Hero: the reference's editorial layout on the crimson velvet, with the real sculpture
 * photograph in a gold-framed panel. No canvas, so first paint is instant.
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
      <div className="container-page relative z-10 grid min-h-[calc(100svh-108px)] grid-cols-1 items-center gap-10 pb-20 pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pb-14">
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

        <div className="relative mx-auto w-full max-w-[420px] lg:mx-0 lg:justify-self-end">
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[86%] w-[86%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-velvet-glow)_30%,transparent),transparent_68%)] blur-2xl"
            aria-hidden="true"
          />
          {active ? (
            <Link
              to={`/product/${active.slug}`}
              className="group relative block overflow-hidden rounded-[16px] border border-gold-300/40 shadow-[0_30px_70px_-30px_var(--color-velvet-ink)]"
              aria-label={`${active.name}, ${formatMoney(active.pricePaise)}`}
            >
              <div className="aspect-square w-full overflow-hidden bg-velvet-deep">
                <img
                  key={active.id}
                  src={active.image}
                  alt={active.name}
                  className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-velvet-ink/85 via-velvet-ink/35 to-transparent px-4 pb-4 pt-16">
                <div className="min-w-0">
                  <p className="truncate font-display text-[16px] leading-tight text-white">{active.name}</p>
                  <p className="num mt-0.5 text-[12.5px] text-white/75">{formatMoney(active.pricePaise)}</p>
                </div>
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-gold-300/50 text-gold-300 transition-colors group-hover:border-gold-300 group-hover:bg-gold-300 group-hover:text-velvet-ink">
                  <ArrowUpRight size={14} strokeWidth={2} />
                </span>
              </div>
            </Link>
          ) : null}
        </div>
      </div>

      <div className="container-page pointer-events-none absolute inset-x-0 bottom-6 z-10">
        <div className="flex items-center gap-2.5 text-[12px] text-white/70">
          <span className="num text-gold-300">{String(Math.min(index + 1, hero.length)).padStart(2, '0')}</span>
          <span aria-hidden="true">/</span>
          <span className="num">{String(Math.max(hero.length, 1)).padStart(2, '0')}</span>
          <span className="mx-1 hidden h-px w-10 bg-white/30 sm:block" aria-hidden="true" />
          <span className="hidden sm:inline">The art of the sacred</span>
        </div>
      </div>

      {hero.length > 1 ? (
        <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-1.5 md:left-auto md:right-10 md:translate-x-0">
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
