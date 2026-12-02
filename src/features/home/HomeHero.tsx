import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/motion/gsap'
import { useReducedMotion } from '@/motion/useReducedMotion'
import { useUi } from '@/state/ui'
import { detectCapabilities } from '@/lib/gpu'
import { EmberField } from './EmberField'
import { HeroPoster } from './HeroPoster'
import { HeroCta } from './HeroCta'

const HeroScene = lazy(() => import('./HeroScene'))

const INTRO_DURATION = 2.2

export function HomeHero() {
  const reduced = useReducedMotion()
  const introSeen = useUi((s) => s.introSeen)
  const setIntroSeen = useUi((s) => s.setIntroSeen)
  const scope = useRef<HTMLDivElement>(null)
  const [skipIntro, setSkipIntro] = useState(introSeen || reduced)
  const [show3d, setShow3d] = useState(false)
  const caps = detectCapabilities()

  useEffect(() => {
    const t = setTimeout(() => setShow3d(true), 120)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (skipIntro) return
    const end = () => {
      setSkipIntro(true)
      setIntroSeen(true)
    }
    const timer = window.setTimeout(end, INTRO_DURATION * 1000)
    const onKey = () => end()
    window.addEventListener('keydown', onKey, { once: true })
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', onKey)
    }
  }, [skipIntro, setIntroSeen])

  useGSAP(
    () => {
      const root = scope.current
      if (!root) return
      const items = root.querySelectorAll('[data-hero-reveal]')
      if (reduced) {
        gsap.set(root.querySelectorAll('[data-hero-veil]'), { opacity: 0, pointerEvents: 'none' })
        gsap.set(items, { opacity: 1, y: 0 })
        gsap.set('[data-hero-line]', { yPercent: 0, opacity: 1 })
        gsap.set('[data-hero-object]', { opacity: 1, y: 0 })
        gsap.set('[data-hero-glow]', { opacity: 1 })
        return
      }

      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })

      if (!skipIntro) {
        tl.set(items, { opacity: 0, y: 24 })
          .set('[data-hero-line]', { yPercent: 105, opacity: 1, immediateRender: true })
          .to('[data-hero-glow]', { opacity: 1, duration: 0.9, ease: 'power2.out' }, 0)
          .to('[data-hero-object]', { opacity: 1, y: 0, duration: 1.2, ease: 'cubic-bezier(0.16,1,0.3,1)' }, 0.25)
          .to('[data-hero-line]', { yPercent: 0, duration: 0.95, stagger: 0.09, ease: 'expo.out' }, 0.5)
          .to('[data-hero-sub]', { opacity: 1, y: 0, duration: 0.8 }, 1.0)
          .to('[data-hero-cta]', { opacity: 1, y: 0, duration: 0.7, stagger: 0.08 }, 1.15)
          .to('[data-hero-veil]', { opacity: 0, duration: 0.7, pointerEvents: 'none' }, 1.4)
      } else {
        tl.set('[data-hero-line]', { yPercent: 0, opacity: 1, clearProps: 'transform' })
          .to('[data-hero-glow]', { opacity: 1, duration: 0.5 }, 0)
          .to(items, { opacity: 1, y: 0, duration: 0.6, stagger: 0.05 }, 0)
          .to('[data-hero-object]', { opacity: 1, y: 0, duration: 0.7 }, 0)
          .set('[data-hero-veil]', { opacity: 0, pointerEvents: 'none' })
      }
      return () => {
        tl.kill()
      }
    },
    { scope, dependencies: [reduced, skipIntro] },
  )

  return (
    <section
      ref={scope}
      className="grain relative isolate min-h-[100svh] overflow-hidden bg-ink-950"
      aria-labelledby="hero-heading"
    >
      <div data-hero-glow className="ember-glow absolute inset-0 opacity-0" aria-hidden="true" />
      <div className="vignette absolute inset-0" aria-hidden="true" />
      <div
        className="absolute inset-0 opacity-[0.55]"
        style={{
          backgroundImage:
            'radial-gradient(90% 60% at 62% 62%, rgb(232 135 30 / 0.10), transparent 62%), radial-gradient(60% 50% at 12% 10%, rgb(122 92 24 / 0.08), transparent 70%)',
        }}
        aria-hidden="true"
      />
      <EmberField className="absolute inset-0 z-[1] h-full w-full" intensity={1} />

      <button
        type="button"
        className="absolute inset-0 z-20 cursor-default"
        onClick={() => {
          if (!skipIntro) {
            setSkipIntro(true)
            setIntroSeen(true)
          }
        }}
        aria-label={skipIntro ? undefined : 'Skip the opening sequence'}
        tabIndex={skipIntro ? -1 : 0}
        data-hero-veil
        style={{ pointerEvents: skipIntro ? 'none' : 'auto', opacity: skipIntro ? 0 : 1 }}
      />

      <div className="container-page relative z-10 grid min-h-[100svh] grid-cols-1 items-center gap-4 pb-14 pt-28 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-6 lg:pb-10 lg:pt-24">
        <div className="relative max-w-[30rem] lg:pt-6">
          <p
            data-hero-reveal
            data-hero-sub
            className="mb-5 flex items-center gap-3 text-[11.5px] text-bone-muted opacity-0"
          >
            <span className="inline-block h-px w-8 bg-gold-500/50" aria-hidden="true" />
            <span lang="hi" className="font-deva text-[13px] text-gold-300/90">
              संध्या
            </span>
            <span>the quiet hour</span>
          </p>

          <h1
            id="hero-heading"
            className="font-display text-[clamp(40px,5.4vw,80px)] leading-[1.02] tracking-[-0.02em] text-bone"
          >
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-hero-line className="block opacity-0">
                A lit corner
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-hero-line className="block opacity-0">
                for the
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-hero-line className="block text-gold-300/95 italic opacity-0">
                quiet hour.
              </span>
            </span>
          </h1>

          <p
            data-hero-reveal
            data-hero-sub
            className="mt-7 max-w-[34ch] text-[15.5px] leading-[1.7] text-bone-muted opacity-0"
          >
            Devotional objects designed in three dimensions, printed, and finished by hand. A diya
            that holds its flame low; a bell tuned to close quickly.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <div data-hero-reveal data-hero-cta className="opacity-0">
              <HeroCta />
            </div>
            <Link
              data-hero-reveal
              data-hero-cta
              to="/craft"
              className="group inline-flex items-center gap-2 text-[13.5px] text-bone-muted opacity-0 transition-colors duration-200 hover:text-bone"
            >
              <span className="border-b border-hairline-dark pb-0.5 transition-colors group-hover:border-gold-500/50">
                See how they are made
              </span>
            </Link>
          </div>
        </div>

        <div data-hero-object className="relative h-[38svh] min-h-[220px] translate-y-6 opacity-0 sm:h-[48svh] lg:h-[76svh]">
          <div className="absolute inset-0">
            {show3d && caps.canRender3d ? (
              <Suspense fallback={<HeroPoster />}>
                <HeroScene />
              </Suspense>
            ) : (
              <HeroPoster />
            )}
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center pb-5">
        <span className="text-[11px] text-bone-muted/80">Scroll</span>
      </div>
    </section>
  )
}
