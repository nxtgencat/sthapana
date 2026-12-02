import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import { listOccasions } from '@/data/repositories/occasions'
import { EmberField } from '@/features/home/EmberField'
import { Silhouette } from '@/ui/Placeholder'
import { formatDate } from '@/lib/money'
import { Skeleton } from '@/ui/Skeleton'

export default function FestivalsPage() {
  const { data, isLoading } = useQuery({ queryKey: ['occasions'], queryFn: listOccasions, staleTime: 10 * 60_000 })
  const festivals = (data ?? []).filter((o) => o.kind === 'festival')
  const moments = (data ?? []).filter((o) => o.kind === 'moment')

  return (
    <>
      <header className="grain relative isolate overflow-hidden border-b border-hairline-dark bg-ink-950">
        <div className="ember-glow absolute inset-0 opacity-55" aria-hidden="true" />
        <div className="vignette absolute inset-0" aria-hidden="true" />
        <EmberField className="absolute inset-0" count={20} intensity={0.7} />
        <div className="container-page relative z-10 pb-14 pt-32 md:pt-40">
          <p className="text-[12px] text-gold-500">Festivals</p>
          <h1 className="mt-3 max-w-[20ch] font-display text-[clamp(34px,5.2vw,62px)] leading-[1.02] text-bone">
            A calendar, kept lightly.
          </h1>
          <p className="mt-5 max-w-[46ch] text-[14.5px] leading-relaxed text-bone-muted">
            Festival dates follow a lunar calendar and shift each year. The dates shown here are
            placeholders and must be verified before publishing.
          </p>
        </div>
      </header>

      <section className="bg-ink-950 py-14 md:py-20">
        <div className="container-page">
          <div className="mb-10 flex items-center gap-2 overflow-x-auto pb-2">
            {festivals.map((festival) => (
              <a
                key={festival.slug}
                href={`#${festival.slug}`}
                className="shrink-0 rounded-full border border-hairline-dark px-3.5 py-2 text-[12.5px] text-bone-muted transition-colors hover:border-gold-500/40 hover:text-bone"
              >
                {festival.name}
              </a>
            ))}
          </div>

          {isLoading ? (
            <div className="grid gap-4 md:grid-cols-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-48 w-full rounded-[14px]" />
              ))}
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {festivals.map((festival, index) => (
                <Link
                  key={festival.slug}
                  id={festival.slug}
                  to={`/shop?occasion=${festival.slug}`}
                  className="group relative isolate flex min-h-[220px] flex-col justify-between overflow-hidden rounded-[14px] border border-hairline-dark bg-ink-900 p-6 transition-colors hover:border-gold-500/30"
                >
                  <div className="ember-glow absolute inset-0 opacity-40 transition-opacity duration-500 group-hover:opacity-70" />
                  <div className="absolute right-0 top-0 grid h-full w-[40%] place-items-center opacity-60">
                    <div className="h-[70%] w-[52%]">
                      <Silhouette kind={index % 3 === 0 ? 'diya' : index % 3 === 1 ? 'kalash' : 'bell'} />
                    </div>
                  </div>
                  <div className="relative">
                    <p className="num text-[11px] text-gold-500/70">
                      {String(index + 1).padStart(2, '0')}
                    </p>
                    <h2 className="mt-2 font-display text-[clamp(24px,3vw,32px)] leading-tight text-bone">
                      {festival.name}
                    </h2>
                    {festival.devaName ? (
                      <p lang="hi" className="mt-0.5 font-deva text-[12px] text-gold-500">{festival.devaName}</p>
                    ) : null}
                    <p className="mt-2 max-w-[24ch] text-[13px] leading-relaxed text-bone-muted">{festival.line}</p>
                  </div>
                  <div className="relative mt-6 flex items-end justify-between gap-3">
                    <p className="text-[12px] text-bone-muted/80">
                      {formatDate(festival.dateStart)}
                      {festival.dateEnd !== festival.dateStart ? ` – ${formatDate(festival.dateEnd)}` : ''}
                      <span className="ml-1 block text-[11px] text-gold-500">Verify before launch</span>
                    </p>
                    <span className="inline-flex items-center gap-1 text-[12px] text-gold-300">
                      Shop
                      <ArrowUpRight size={13} strokeWidth={1.6} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}

          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {moments.map((moment) => (
              <Link
                key={moment.slug}
                to={`/shop?occasion=${moment.slug}`}
                className="rounded-[14px] border border-hairline-dark bg-ink-900 p-6 transition-colors hover:border-gold-500/30"
              >
                <p className="text-[11px] text-gold-500/70">{moment.dateLabel}</p>
                <h2 className="mt-2 font-display text-[24px] text-bone">{moment.name}</h2>
                <p className="mt-1 text-[13px] text-bone-muted">{moment.line}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
