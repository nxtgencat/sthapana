import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[80svh] items-center justify-center bg-ink-950 px-6">
      <div className="relative max-w-sm text-center">
        <div className="absolute inset-x-0 -top-24 mx-auto h-40 w-40 rounded-full bg-saffron-500/10 blur-3xl" aria-hidden="true" />
        <svg viewBox="0 0 24 32" className="mx-auto size-8 text-gold-500" aria-hidden="true" fill="none">
          <path d="M12 4c-3 6-5 9-5 13a5 5 0 0 0 10 0c0-4-2-7-5-13Z" stroke="currentColor" strokeWidth="1" />
          <path d="M12 13c-1.4 2.4-2.2 3.6-2.2 5a2.2 2.2 0 0 0 4.4 0c0-1.4-.8-2.6-2.2-5Z" fill="currentColor" opacity="0.35" />
        </svg>
        <h1 className="mt-6 font-display text-[clamp(30px,5vw,44px)] leading-tight text-bone">Path not found</h1>
        <p className="mt-3 text-[14px] leading-relaxed text-bone-muted">
          This page is not part of the shop. The catalogue is still where you left it.
        </p>
        <Link
          to="/shop"
          className="mt-7 inline-flex h-11 items-center rounded-[10px] bg-saffron-500 px-5 text-[14px] font-medium text-ink-950 transition-colors hover:bg-ember-400"
        >
          Browse the objects
        </Link>
      </div>
    </div>
  )
}
