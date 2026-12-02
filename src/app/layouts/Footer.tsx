import { Link } from 'react-router'
import { brand } from '@/data/brand'
import { resetDemoData } from '@/features/content/useFaqs'
import { Camera, MessageCircle, MapPin } from 'lucide-react'

const columns = [
  {
    title: 'Shop',
    links: [
      { label: 'All sculptures', to: '/shop' },
      { label: 'Lord Shiva', to: '/collections/lord-shiva' },
      { label: 'Devi Shakti', to: '/collections/devi-shakti' },
      { label: 'Vishnu & Bhakti', to: '/collections/vishnu-bhakti' },
      { label: 'Temple Art', to: '/collections/temple-art' },
    ],
  },
  {
    title: 'Explore',
    links: [
      { label: 'Our story', to: '/craft' },
      { label: 'Gifting', to: '/gifting' },
      { label: 'Festivals', to: '/festivals' },
      { label: 'Care guide', to: '/care' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    title: 'Help',
    links: [
      { label: 'FAQ', to: '/faq' },
      { label: 'Shipping', to: '/shipping' },
      { label: 'Returns', to: '/returns' },
      { label: 'Your account', to: '/account' },
      { label: 'Track an order', to: '/account/orders' },
    ],
  },
]

export function Footer() {
  const isDev = import.meta.env.DEV
  return (
    <footer className="crimson-velvet border-t-[3px] border-gold-500 text-white">
      <div className="container-page pb-8 pt-14">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <img
              src="/media/brand/wordmark.png"
              alt={brand.name}
              className="h-12 w-auto"
              width={280}
              height={96}
            />
            <p className="mt-4 max-w-xs text-[13.5px] leading-relaxed text-white/80">
              Crafted with devotion.
              <br />
              Inspired by heritage.
            </p>

            <div className="mt-6 flex items-center gap-2.5">
              <a
                href={brand.socials[0].href}
                target="_blank"
                rel="noopener noreferrer"
                className="grid size-9 place-items-center rounded-full border border-white/25 text-white/85 transition-colors hover:border-gold-300 hover:text-gold-300"
                aria-label="Follow @srishtiartlier on Instagram"
              >
                <Camera size={16} strokeWidth={1.8} />
              </a>
              <a
                href="https://wa.me/910000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="grid size-9 place-items-center rounded-full border border-white/25 text-white/85 transition-colors hover:border-gold-300 hover:text-gold-300"
                aria-label="Message the studio on WhatsApp"
              >
                <MessageCircle size={16} strokeWidth={1.8} />
              </a>
              <span className="ml-1 text-[12px] text-white/65">@srishtiartlier</span>
            </div>

            <div className="mt-6 space-y-1.5 text-[12.5px] text-white/75">
              <p className="flex items-center gap-1.5">
                <MapPin size={13} strokeWidth={1.8} className="text-gold-300" />
                Made with reverence in India
              </p>
              <p>{brand.support.hours}</p>
              <p>{brand.email}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <p className="text-[12px] font-medium text-gold-300">{col.title}</p>
                <ul className="mt-3.5 flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        className="text-[13px] text-white/80 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              <span className="text-[11.5px] text-white/60">Pay with</span>
              {['UPI', 'Visa', 'Mastercard', 'RuPay', 'Netbanking', 'COD'].map((p) => (
                <span
                  key={p}
                  className="rounded-[4px] border border-white/20 px-1.5 py-0.5 text-[10.5px] text-white/70"
                >
                  {p}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-4 text-[12px] text-white/70">
              <Link to="/terms" className="hover:text-white">Terms</Link>
              <Link to="/privacy" className="hover:text-white">Privacy</Link>
              {isDev ? (
                <button
                  type="button"
                  onClick={() => {
                    void resetDemoData().then(() => window.location.reload())
                  }}
                  className="text-gold-300 hover:text-gold-300/80"
                >
                  Reset demo
                </button>
              ) : null}
            </div>
          </div>
          <p className="text-[12.5px] leading-relaxed text-white/55">
            {brand.legal.entity}. GSTIN and trade licence to be added before launch. Prices include
            GST. Festival dates are placeholders and follow a lunar calendar; verify before publishing.
          </p>
        </div>
      </div>
    </footer>
  )
}
