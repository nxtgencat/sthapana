import { Link } from 'react-router'
import { Reveal } from '@/motion/Reveal'

const columns = [
  {
    title: 'Where to place it',
    body: 'A shelf at chest height, clear of a doorway swing. Keep a lamp out of direct sun: the finish will last longer and the flame will read better in low light.',
  },
  {
    title: 'How to clean it',
    body: 'Dust with a dry, soft cloth. Water and stone do not agree; the same is true of wood. Never polish the inside of a bell.',
  },
  {
    title: 'How to unbox it',
    body: 'Open the outer carton flat. Lift by the base, never the drip plate. Keep the fitted insert: it is the safest way to move the piece again.',
  },
]

export function CareSection() {
  return (
    <section className="on-sandal relative bg-sandal-50 py-20 text-clay-800 md:py-28" aria-labelledby="care-heading">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-20">
          <Reveal>
            <h2
              id="care-heading"
              className="max-w-[16ch] font-display text-[clamp(28px,4vw,46px)] leading-[1.06] text-clay-800"
            >
              A dry cloth goes a long way.
            </h2>
            <p className="mt-4 max-w-[34ch] text-[14px] leading-relaxed text-clay-600">
              Three things to know before the first flame, written plainly.
            </p>
            <Link
              to="/care"
              className="mt-7 inline-flex items-center gap-2 text-[13px] text-gold-700 underline decoration-hairline-light underline-offset-4 transition-colors hover:text-clay-800"
            >
              Full care guide
            </Link>
          </Reveal>

          <div className="grid gap-px overflow-hidden rounded-[14px] border border-hairline-light bg-hairline-light sm:grid-cols-3">
            {columns.map((col, i) => (
              <Reveal key={col.title} delay={i * 0.07} className="bg-sandal-50 p-6 md:p-7">
                <h3 className="font-display text-[19px] leading-tight text-clay-800">{col.title}</h3>
                <p className="mt-2.5 text-[13px] leading-[1.7] text-clay-600">{col.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
