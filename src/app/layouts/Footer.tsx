import { Link } from 'react-router'
import { brand } from '@/data/brand'
import { resetDemoData } from '@/features/content/useFaqs'

const columns = [
  {
    title: 'Shop',
    links: [
      { label: 'All objects', to: '/shop' },
      { label: 'Murtis', to: '/collections/murtis' },
      { label: 'Diyas and lamps', to: '/collections/diyas-and-lamps' },
      { label: 'Yantras and plates', to: '/collections/yantras-and-plates' },
      { label: 'Temple miniatures', to: '/collections/temple-miniatures' },
      { label: 'Gift sets', to: '/collections/gift-sets' },
    ],
  },
  {
    title: 'Visit',
    links: [
      { label: 'Craft', to: '/craft' },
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
      { label: 'Shipping and packing', to: '/shipping' },
      { label: 'Returns', to: '/returns' },
      { label: 'Your account', to: '/account' },
      { label: 'Track an order', to: '/account/orders' },
    ],
  },
]

export function Footer() {
  const isDev = import.meta.env.DEV
  return (
    <footer className="relative overflow-hidden border-t border-hairline-dark bg-ink-950">
      <div className="container-page pb-10 pt-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <p className="font-display text-[clamp(44px,7vw,84px)] leading-[0.95] tracking-[-0.01em] text-bone">
              Sthapana
            </p>
            <p className="mt-4 max-w-xs text-[13.5px] leading-relaxed text-bone-muted">
              {brand.introLine} Objects designed in three dimensions.
            </p>
            <div className="mt-8 space-y-1 text-[12.5px] text-bone-muted">
              <p>{brand.support.hours}</p>
              <p>{brand.support.responseLine}</p>
              <p className="text-bone-muted/80">{brand.phone}</p>
              <p className="text-bone-muted/80">{brand.email}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <p className="text-[12px] text-gold-500">{col.title}</p>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        className="text-[13px] text-bone-muted transition-colors duration-200 hover:text-bone"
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

        <div className="mt-14 flex flex-col gap-4 border-t border-hairline-dark pt-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-bone-muted">Pay with</span>
              {['UPI', 'Visa', 'Mastercard', 'RuPay', 'Netbanking', 'COD'].map((p) => (
                <span
                  key={p}
                  className="rounded-[5px] border border-hairline-dark px-1.5 py-0.5 text-[11px] text-bone-muted/80"
                >
                  {p}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-4 text-[11.5px] text-bone-muted">
              {brand.socials.map((s) => (
                <a key={s.label} href={s.href} className="transition-colors hover:text-bone">
                  {s.label}
                </a>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap items-start justify-between gap-3 text-[12px] leading-relaxed text-bone-muted/80">
            <p className="max-w-[46ch]">
              {brand.legal.entity}. GSTIN and trade licence to be added before launch. Prices include GST.
              Festival dates shown on this site are placeholders and follow a lunar calendar; verify before
              publishing.
            </p>
            <div className="flex items-center gap-4">
              <Link to="/terms" className="hover:text-bone-muted">Terms</Link>
              <Link to="/privacy" className="hover:text-bone-muted">Privacy</Link>
              {isDev ? (
                <button
                  type="button"
                  onClick={() => {
                    void resetDemoData().then(() => window.location.reload())
                  }}
                  className="text-gold-300 hover:text-gold-500"
                >
                  Reset demo data
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
