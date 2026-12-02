import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/motion/gsap'
import { useReducedMotion } from '@/motion/useReducedMotion'

/** One flame, once. Warm the page, then settle. No confetti. */
export function DiyaMoment({ onDone }: { onDone?: () => void }) {
  const scope = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      if (reduced) {
        onDone?.()
        return
      }
      const tl = gsap.timeline({ onComplete: () => onDone?.() })
      tl.fromTo('[data-diya-glow]', { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.8, ease: 'power2.out' }, 0)
        .fromTo('[data-diya-flame]', { opacity: 0, scaleY: 0.3, transformOrigin: '50% 100%' }, { opacity: 1, scaleY: 1, duration: 0.5, ease: 'back.out(1.8)' }, 0.15)
        .fromTo('[data-diya-halo]', { opacity: 0 }, { opacity: 1, duration: 0.9 }, 0.3)
        .to('[data-diya-glow]', { opacity: 0.55, duration: 1.2, ease: 'sine.inOut' }, 0.9)
        .to('[data-diya-halo]', { opacity: 0.6, duration: 1.2, ease: 'sine.inOut' }, 0.9)
      return () => {
        tl.kill()
      }
    },
    { scope, dependencies: [reduced] },
  )

  return (
    <div ref={scope} className="relative flex flex-col items-center">
      <div className="relative size-32 md:size-40" aria-hidden="true">
        <div data-diya-glow className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(232,135,30,0.35),rgba(163,32,31,0.12)_45%,transparent_70%)] blur-xl" />
        <div data-diya-halo className="absolute inset-6 rounded-full border border-gold-500/20" />
        <svg viewBox="0 0 120 120" className="relative h-full w-full">
          <ellipse cx="60" cy="92" rx="34" ry="6" fill="#000" opacity="0.35" />
          <path
            d="M26 76c0 10 14 17 34 17s34-7 34-17c0-8-16-12-34-12S26 68 26 76Z"
            fill="#2A1B16"
            stroke="#C9A24A"
            strokeOpacity="0.35"
            strokeWidth="0.8"
          />
          <path d="M86 70c8-1 12-3 12-6 0-4-6-6-13-7" stroke="#C9A24A" strokeOpacity="0.3" strokeWidth="0.8" fill="none" />
          <g data-diya-flame>
            <path d="M60 40c-6 10-9 15-9 21a9 9 0 0 0 18 0c0-6-3-11-9-21Z" fill="#F2A33A" />
            <path d="M60 50c-3 5-4.5 7.5-4.5 10.5a4.5 4.5 0 0 0 9 0c0-3-1.5-5.5-4.5-10.5Z" fill="#FFF0CC" opacity="0.85" />
          </g>
        </svg>
      </div>
    </div>
  )
}
