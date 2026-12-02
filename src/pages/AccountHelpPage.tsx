import { Link } from 'react-router'
import { brand } from '@/data/brand'
import { useFaqs } from '@/features/content/useFaqs'

export default function AccountHelpPage() {
  const faqs = useFaqs()
  return (
    <div>
      <h2 className="font-display text-[24px] text-clay-800">Help</h2>
      <p className="mt-1.5 text-[12.5px] text-clay-600">{brand.support.hours}. {brand.support.responseLine}</p>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <Link to="/returns" className="rounded-[10px] border border-hairline-light bg-white p-4 transition-colors hover:bg-sandal-100">
          <p className="text-[13px] text-clay-800">A piece arrived damaged</p>
          <p className="mt-1 text-[11.5px] leading-relaxed text-clay-600">What to photograph, and where to send it.</p>
        </Link>
        <Link to="/shipping" className="rounded-[10px] border border-hairline-light bg-white p-4 transition-colors hover:bg-sandal-100">
          <p className="text-[13px] text-clay-800">Where is my order?</p>
          <p className="mt-1 text-[11.5px] leading-relaxed text-clay-600">Dispatch windows and packing.</p>
        </Link>
        <Link to="/faq" className="rounded-[10px] border border-hairline-light bg-white p-4 transition-colors hover:bg-sandal-100">
          <p className="text-[13px] text-clay-800">Finishes and engraving</p>
          <p className="mt-1 text-[11.5px] leading-relaxed text-clay-600">What the four finishes read like in person.</p>
        </Link>
        <Link to="/contact" className="rounded-[10px] border border-hairline-light bg-white p-4 transition-colors hover:bg-sandal-100">
          <p className="text-[13px] text-clay-800">Write to the studio</p>
          <p className="mt-1 text-[11.5px] leading-relaxed text-clay-600">{brand.email}</p>
        </Link>
      </div>

      <div className="mt-6 rounded-[12px] border border-hairline-light bg-white p-5">
        <p className="text-[11px] text-clay-600">Quick answers</p>
        <dl className="mt-3 space-y-3">
          {(faqs.data ?? []).slice(0, 4).map((faq) => (
            <div key={faq.id}>
              <dt className="text-[13px] text-clay-800">{faq.q}</dt>
              <dd className="mt-1 text-[12px] leading-relaxed text-clay-600">{faq.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}
