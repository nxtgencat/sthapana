import { useNavigate } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import { cn } from '@/lib/cn'

/**
 * A back affordance for pages the header cannot explain. Uses browser history when the
 * visitor arrived from inside the app, and falls back to a named destination when they
 * landed directly, so the control never does nothing.
 */
export function BackLink({
  to,
  label,
  fallbackLabel,
  className,
  tone = 'light',
}: {
  /** Where to go when there is no in-app history. */
  to: string
  label: string
  /** Shown only in the rare direct-landing case, so the control still makes sense. */
  fallbackLabel?: string
  className?: string
  tone?: 'light' | 'onDark'
}) {
  const navigate = useNavigate()

  function goBack(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault()
    const fromApp = typeof window !== 'undefined' && window.history.state?.idx > 0
    if (fromApp) navigate(-1)
    else navigate(to)
  }

  return (
    <Link
      to={to}
      onClick={goBack}
      className={cn(
        'group inline-flex items-center gap-1.5 text-[12px] font-medium transition-colors',
        tone === 'onDark'
          ? 'text-white/75 hover:text-white'
          : 'text-clay-600 hover:text-clay-800',
        className,
      )}
      aria-label={fallbackLabel ?? label}
    >
      <ArrowLeft
        size={13}
        strokeWidth={1.9}
        className="transition-transform duration-200 group-hover:-translate-x-0.5"
      />
      {label}
    </Link>
  )
}
