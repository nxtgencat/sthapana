import { Link } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { ArrowRight, PackageCheck, ShieldCheck, Sparkles } from 'lucide-react'
import { getFeatured } from '@/data/repositories/products'
import { brand } from '@/data/brand'
import { Reveal } from '@/motion/Reveal'

const stages = [
  {
    n: '01',
    name: 'Sculpt',
    body: 'Each form is modelled in three dimensions, then studied from every angle. Weight, balance and where the light will land are settled before a single layer is printed.',
  },
  {
    n: '02',
    name: 'Print',
    body: 'Printed at 0.2 mm resolution so the crown, the ornament and the carved base survive. Wall thickness follows the piece, not the machine.',
  },
  {
    n: '03',
    name: 'Finish',
    body: 'Sanded, sealed and hand-finished in a warm bronze tone. Recesses are darkened so the carving reads from across a room, not only up close.',
  },
  {
    n: '04',
    name: 'Pack',
    body: 'Sleeved, cushioned in shock-proof foam and double-boxed. Loose parts travel separately, and the insert is kept so the piece can be moved again.',
  },
]

const promises = [
  {
    icon: Sparkles,
    title: 'Fine temple detail',
    body: 'Crowns, ornaments and carved bases printed at a resolution that holds up in the hand.',
  },
  {
    icon: ShieldCheck,
    title: 'Insured delivery',
    body: 'Shock-proof foam on every order, shipped pan-India via Delhivery with a live waybill.',
  },
  {
    icon: PackageCheck,
    title: 'Packed for fragile',
    body: 'A fitted insert and a double box, standard on every order. Not an add-on.',
  },
]

export default function CraftPage() {
  const { data: pieces = [] } = useQuery({
    queryKey: ['craft-pieces'],
    queryFn: () => getFeatured(3),
    staleTime: 10 * 60_000,
  })

  return (
    <>
      <header className="crimson-velvet relative isolate overflow-hidden">
        <div className="container-page relative z-10 pb-16 pt-20 md:pb-24 md:pt-28">
          <p className="flex items-center gap-3 text-[12px] font-medium text-gold-300">
            <span className="inline-block h-px w-8 bg-gold-300/60" aria-hidden="true" />
            Our story
          </p>
          <h1 className="mt-4 max-w-[16ch] font-display text-[clamp(38px,6vw,78px)] leading-[0.98] text-white">
            Printed, then touched.
          </h1>
          <p className="mt-6 max-w-[46ch] text-[15px] leading-[1.75] text-white/85">
            These are not cast in one piece. Each stage is a decision the next stage has to live
            with: how thick a wall can be, how far a highlight travels, how much a piece should weigh
            in the hand.
          </p>
        </div>
      </header>

      <section className="bg-white py-16 md:py-24" aria-labelledby="promise-heading">
        <div className="container-page">
          <Reveal>
            <h2 id="promise-heading" className="max-w-[22ch] font-display text-[clamp(26px,3.6vw,42px)] leading-[1.08] text-clay-800">
              The Srishti Artlier promise
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-6">
            {promises.map((promise, i) => (
              <Reveal key={promise.title} delay={i * 0.06} className="border-t border-hairline-light pt-5">
                <promise.icon size={19} strokeWidth={1.6} className="text-kumkum-500" />
                <h3 className="mt-3 font-display text-[19px] text-clay-800">{promise.title}</h3>
                <p className="mt-2 text-[13px] leading-[1.7] text-clay-600">{promise.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-hairline-light bg-sandal-50 py-16 md:py-24" aria-labelledby="stages-heading">
        <div className="container-page">
          <Reveal>
            <h2 id="stages-heading" className="max-w-[18ch] font-display text-[clamp(26px,3.6vw,42px)] leading-[1.08] text-clay-800">
              Four stages, in order.
            </h2>
            <p className="mt-3 max-w-[52ch] text-[14px] leading-relaxed text-clay-600">
              Nothing here is cast in one piece. Each stage is a decision the next stage has to live with.
            </p>
          </Reveal>
          <ol className="mt-10 grid gap-8 md:grid-cols-4 md:gap-6">
            {stages.map((stage) => (
              <li key={stage.n} className="border-t border-hairline-light pt-5">
                <span className="num text-[12px] font-semibold text-kumkum-500">{stage.n}</span>
                <h3 className="mt-2 font-display text-[clamp(20px,2.2vw,25px)] leading-tight text-clay-800">
                  {stage.name}
                </h3>
                <p className="mt-2 text-[13px] leading-[1.7] text-clay-600">{stage.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24" aria-labelledby="from-studio-heading">
        <div className="container-page">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="from-studio-heading" className="max-w-[20ch] font-display text-[clamp(26px,3.6vw,42px)] leading-[1.08] text-clay-800">
                From the studio.
              </h2>
              <p className="mt-3 max-w-[50ch] text-[14px] leading-relaxed text-clay-600">
                The pieces that show the finish best, photographed as they leave the workbench.
              </p>
            </div>
            <Link
              to="/shop"
              className="group inline-flex items-center gap-2 text-[13px] font-medium text-kumkum-500 transition-colors hover:text-kumkum-700"
            >
              See the catalogue
              <ArrowRight size={14} strokeWidth={2} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Reveal>

          <div className="mt-9 grid gap-4 sm:grid-cols-3">
            {pieces.map((piece, i) => (
              <Reveal key={piece.id} delay={i * 0.05}>
                <Link to={`/product/${piece.slug}`} className="group block">
                  <div className="aspect-square overflow-hidden rounded-[14px] border border-hairline-light bg-sandal-100">
                    <img
                      src={piece.image}
                      alt={piece.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-3 font-display text-[17px] text-clay-800 transition-colors group-hover:text-kumkum-500">
                    {piece.name}
                  </p>
                  <p className="mt-0.5 text-[12.5px] text-clay-600">{piece.line}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="on-sandal border-t border-hairline-light bg-sandal-50 py-16 text-clay-800 md:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="max-w-[18ch] font-display text-[clamp(26px,3.4vw,40px)] leading-[1.08] text-clay-800">
              Fragile is a design constraint.
            </h2>
            <p className="mt-4 max-w-[46ch] text-[14px] leading-[1.75] text-clay-600">
              Every object is sleeved, cushioned in a fitted insert and double-boxed. The outer carton
              is sealed by hand. Loose parts are packed separately. This is standard on every order,
              not an add-on.
            </p>
            <Link
              to="/shipping"
              className="mt-5 inline-block text-[13px] text-gold-700 underline decoration-hairline-light underline-offset-4"
            >
              How we pack
            </Link>
            <p className="mt-6 max-w-[46ch] text-[13px] leading-[1.7] text-clay-600">
              {brand.shipping.promise}. {brand.shipping.note} Standard delivery is free on orders over
              ₹2,000.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="grid grid-cols-2 gap-3">
            {['Sleeve', 'Fitted insert', 'Inner box', 'Outer carton'].map((label, i) => (
              <div key={label} className="rounded-[10px] border border-hairline-light bg-white p-4">
                <span className="num text-[12px] text-gold-700">0{i + 1}</span>
                <p className="mt-1 font-display text-[16px] text-clay-800">{label}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  )
}
