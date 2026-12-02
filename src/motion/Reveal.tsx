import { useRef, type ReactNode } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, SplitText } from './gsap'
import { useReducedMotion } from './useReducedMotion'

/** A one-shot 12px rise for body copy and blocks. Respects reduced motion. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 12,
  once = true,
}: {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  once?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      const node = ref.current
      if (!node) return
      if (reduced) {
        gsap.set(node, { opacity: 1, y: 0 })
        return
      }
      gsap.fromTo(
        node,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          delay,
          ease: 'power3.out',
          scrollTrigger: { trigger: node, start: 'top 88%', once },
        },
      )
    },
    { scope: ref, dependencies: [reduced] },
  )

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

/**
 * Line-masked heading reveal. One-shot at 85% viewport. Large headings only,
 * because the mask costs a split per line.
 */
export function SplitHeading({
  children,
  className,
  as = 'h2',
  delay = 0,
}: {
  children: ReactNode
  className?: string
  as?: 'h1' | 'h2' | 'h3'
  delay?: number
}) {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      const node = ref.current
      if (!node) return
      if (reduced) {
        gsap.set(node, { opacity: 1 })
        return
      }
      const split = new SplitText(node, { type: 'lines', linesClass: 'split-line' })
      gsap.set(node, { opacity: 1 })
      gsap.set(split.lines, { overflow: 'hidden' })
      gsap.fromTo(
        split.lines,
        { yPercent: 105 },
        {
          yPercent: 0,
          duration: 0.9,
          delay,
          ease: 'expo.out',
          stagger: 0.09,
          scrollTrigger: { trigger: node, start: 'top 85%', once: true },
        },
      )
      return () => split.revert()
    },
    { scope: ref, dependencies: [reduced] },
  )

  const Tag = as
  return (
    <Tag ref={ref as never} className={className} style={{ opacity: reduced ? 1 : 0 }}>
      {children}
    </Tag>
  )
}
