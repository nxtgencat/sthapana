import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import { listOccasions } from '@/data/repositories/occasions'
import { Reveal } from '@/motion/Reveal'
import { Silhouette } from '@/ui/Placeholder'
import { cn } from '@/lib/cn'

export function OccasionsSection() {
  const { data } = useQuery({ queryKey: ['occasions'], queryFn: listOccasions, staleTime: 10 * 60_000 })
  const festivals = (data ?? []).filter((o) => o.kind === 'festival').slice(0, 5)
  const moments = (data ?? []).filter((o) => o.kind === 'moment')

  return (
    <section className="bg-ink-950 py-20 md:py-28" aria-labelledby="occasions-heading">
      <div className="container-page">
        <Reveal>
          <h2
            id="occasions-heading"
            className="max-w-[26ch] font-display text-[clamp(28px,4vw,48px)] leading-[1.06] text-bone"
          >
            Some objects are bought for a date.
          </h2>
        </Reveal>

        <div className="mt-10 flex gap-2 overflow-x-auto pb-2 [-ms-scrollbar-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {festivals.map((occasion) => (
            <Link
              key={occasion.slug}
              to={`/shop?occasion=${occasion.slug}`}
              className="group shrink-0 rounded-full border border-hairline-dark px-4 py-2.5 transition-colors hover:border-gold-500/40 hover:bg-ink-900"
            >
              <span className="flex items-baseline gap-2">
                <span className="text-[13px] text-bone">{occasion.name}</span>
                {occasion.devaName ? (
                  <span lang="hi" className="font-deva text-[11px] text-gold-500">
                    {occasion.devaName}
                  </span>
                ) : null}
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {moments.map((moment, i) => (
            <Link
              key={moment.slug}
              to={i === 0 ? '/shop?occasion=housewarming' : '/shop?occasion=wedding-gifting'}
              className={cn(
                'group relative isolate overflow-hidden rounded-[14px] border border-hairline-dark bg-ink-900',
                'min-h-[320px] p-6 md:min-h-[360px] md:p-8',
              )}
            >
              <div className="ember-glow absolute inset-0 opacity-45 transition-opacity duration-700 group-hover:opacity-80" />
              <div className="absolute inset-y-0 right-0 grid w-[46%] place-items-center opacity-70 transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5">
                <div className="h-[70%] w-[64%]">
                  <Silhouette kind={i === 0 ? 'kalash' : 'stack'} />
                </div>
              </div>
              <div className="relative flex h-full max-w-[58%] flex-col justify-between gap-16">
                <div>
                  <p className="text-[12px] text-gold-500">
                    {moment.dateLabel}
                  </p>
                  <h3 className="mt-3 font-display text-[clamp(24px,3vw,34px)] leading-tight text-bone">
                    {moment.name}
                  </h3>
                  <p className="mt-2 max-w-[24ch] text-[13.5px] leading-relaxed text-bone-muted">{moment.line}</p>
                </div>
                <span className="inline-flex items-center gap-2 text-[12.5px] text-gold-300">
                  Curated sets
                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.6}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <p className="mt-6 text-[12px] text-bone-muted/80">
          Festival dates shown are placeholders. Lunar calendar dates must be verified before launch.
        </p>
      </div>
    </section>
  )
}
