import { useEffect, useRef, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

/**
 * A one-shot rise for body copy and blocks.
 *
 * Uses IntersectionObserver rather than ScrollTrigger: the observer re-evaluates on
 * every layout change, so content that grows while images load cannot be left stuck
 * at opacity 0. If the observer is unavailable, the content is shown immediately.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 12,
}: {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || typeof IntersectionObserver === 'undefined') {
      node.dataset.shown = 'true'
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-shown')
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.01 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={cn('reveal', className)}
      style={{ transitionDelay: delay ? `${delay}s` : undefined, '--reveal-y': `${y}px` } as React.CSSProperties}
    >
      {children}
    </div>
  )
}

/**
 * Line-masked heading reveal. Splits on load and rises the lines one after another
 * once the heading enters the viewport. Falls back to plain visible text.
 */
export function SplitHeading({
  children,
  className,
  as = 'h2',
}: {
  children: ReactNode
  className?: string
  as?: 'h1' | 'h2' | 'h3'
  delay?: number
}) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || typeof IntersectionObserver === 'undefined') {
      node.classList.add('is-shown')
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-shown')
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -15% 0px', threshold: 0.01 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const Tag = as
  return (
    <Tag ref={ref as never} className={cn('reveal-heading', className)}>
      {children}
    </Tag>
  )
}
