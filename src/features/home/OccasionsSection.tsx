import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import { listOccasions } from '@/data/repositories/occasions'
import { Reveal } from '@/motion/Reveal'

export function OccasionsSection() {
  const { data } = useQuery({ queryKey: ['occasions'], queryFn: listOccasions, staleTime: 10 * 60_000 })
  const festivals = (data ?? []).filter((o) => o.kind === 'festival').slice(0, 6)
  const moments = (data ?? []).filter((o) => o.kind === 'moment')

  return (
    <section className="bg-sandal-50 py-16 md:py-20" aria-labelledby="occasions-heading">
      <div className="container-page">
        <Reveal>
          <h2 id="occasions-heading" className="max-w-[26ch] font-display text-[clamp(26px,3.4vw,40px)] leading-[1.1] text-clay-800">
            Some pieces are bought for a date.
          </h2>
        </Reveal>

        <div className="mt-7 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {festivals.map((occasion) => (
            <Link
              key={occasion.slug}
              to={`/shop?occasion=${occasion.slug}`}
              className="shrink-0 rounded-full border border-hairline-light bg-white px-4 py-2 text-[13px] text-clay-600 transition-colors hover:border-kumkum-500/40 hover:text-clay-800"
            >
              {occasion.name}
              {occasion.devaName ? (
                <span lang="hi" className="ml-2 font-deva text-[11px] text-gold-700">{occasion.devaName}</span>
              ) : null}
            </Link>
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {moments.map((moment) => (
            <Link
              key={moment.slug}
              to={`/shop?occasion=${moment.slug}`}
              className="group flex items-center justify-between gap-4 rounded-[14px] border border-hairline-light bg-white p-6 transition-colors hover:border-kumkum-500/30"
            >
              <div>
                <p className="text-[11.5px] text-gold-700">{moment.dateLabel}</p>
                <h3 className="mt-1.5 font-display text-[clamp(22px,2.6vw,28px)] text-clay-800">{moment.name}</h3>
                <p className="mt-1 text-[13px] text-clay-600">{moment.line}</p>
              </div>
              <span className="grid size-9 shrink-0 place-items-center rounded-full border border-hairline-light text-kumkum-500 transition-colors group-hover:border-kumkum-500 group-hover:bg-kumkum-500 group-hover:text-white">
                <ArrowUpRight size={15} strokeWidth={2} />
              </span>
            </Link>
          ))}
        </div>

        <p className="mt-5 text-[12px] text-clay-600">
          Festival dates are placeholders. Lunar calendar dates must be verified before launch.
        </p>
      </div>
    </section>
  )
}
