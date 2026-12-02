import { Link } from 'react-router'
import { Reveal } from '@/motion/Reveal'

const columns = [
  {
    title: 'Where to place it',
    body: 'A shelf at chest height, clear of a doorway swing. Keep a sculpture out of direct sun so the finish keeps its tone.',
  },
  {
    title: 'How to clean it',
    body: 'Dust with a dry, soft cloth. Water and the bronze finish do not agree. Never use a wet cloth on the base.',
  },
  {
    title: 'How to unbox it',
    body: 'Open the outer carton flat. Lift by the base, never the crown. Keep the foam insert: it is the safest way to move the piece again.',
  },
]

export function CareSection() {
  return (
    <section className="bg-sandal-100 py-16 md:py-20" aria-labelledby="care-heading">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16">
          <Reveal>
            <h2 id="care-heading" className="max-w-[18ch] font-display text-[clamp(26px,3.4vw,40px)] leading-[1.1] text-clay-800">
              A dry cloth goes a long way.
            </h2>
            <p className="mt-3 max-w-[36ch] text-[14px] leading-relaxed text-clay-600">
              Three things to know before the first placement, written plainly.
            </p>
            <Link
              to="/care"
              className="mt-5 inline-block text-[13px] font-medium text-kumkum-500 underline decoration-kumkum-500/30 underline-offset-4 transition-colors hover:text-kumkum-700"
            >
              Full care guide
            </Link>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-3">
            {columns.map((col, i) => (
              <Reveal key={col.title} delay={i * 0.06} className="rounded-[12px] border border-hairline-light bg-white p-5">
                <h3 className="font-display text-[17px] leading-tight text-clay-800">{col.title}</h3>
                <p className="mt-2 text-[13px] leading-[1.7] text-clay-600">{col.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
