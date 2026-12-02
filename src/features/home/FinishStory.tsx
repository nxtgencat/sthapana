import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '@/motion/useReducedMotion'
import type { FinishId } from '@/data/schemas'
import { finishIds, finishLabel, finishSwatch } from '@/three/materials'
import { ProceduralObject } from '@/three/ProceduralObject'
import { Scene } from '@/three/Scene'
import { FillLight, FlameLight, RimLight, SanctumEnvironment } from '@/three/Lighting'
import { Pedestal } from '@/three/Pedestal'
import { cn } from '@/lib/cn'
import { detectCapabilities } from '@/lib/gpu'
import { Silhouette } from '@/ui/Placeholder'

const copy: Record<FinishId, { title: string; body: string }> = {
  'antique-brass': {
    title: 'Antique Brass',
    body: 'Warm, slightly darkened at the recesses. The finish that holds light longest.',
  },
  'matte-obsidian': {
    title: 'Matte Obsidian',
    body: 'A low-sheen near-black. It reads as weight rather than shine.',
  },
  'ivory-stone': {
    title: 'Ivory Stone',
    body: 'Soft, matte, mineral. The quietest of the four in a lit room.',
  },
  rosewood: {
    title: 'Rosewood',
    body: 'Deep warm brown with a closed grain. Best on a wooden shelf.',
  },
}

function FinishScene({ finish }: { finish: FinishId }) {
  return (
    <Scene className="h-full w-full" label={`Kshana bell in ${finishLabel(finish)}`} cameraPosition={[0, 0.1, 3.3]} fov={30}>
      <FillLight />
      <FlameLight />
      <RimLight />
      <SanctumEnvironment />
      <group position={[0, -0.3, 0]} scale={0.72}>
        <ProceduralObject kind="bell" finish={finish} />
        <Pedestal height={0.09} radius={0.34} />
      </group>
    </Scene>
  )
}

export function FinishStory() {
  const scope = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const caps = detectCapabilities()
  const [active, setActive] = useState(0)
  const enabled = !reduced && caps.canRender3d && typeof window !== 'undefined' && window.innerWidth >= 1024

  useGSAP(
    () => {
      if (!enabled) return
      const root = scope.current
      if (!root) return
      const pin = root.querySelector('[data-finish-pin]')
      if (!pin) return

      const trigger = ScrollTrigger.create({
        trigger: root,
        start: 'top top',
        end: '+=200%',
        pin: pin,
        scrub: true,
        onUpdate: (self) => {
          const index = Math.min(3, Math.floor(self.progress * 4))
          setActive(index)
        },
      })
      return () => trigger.kill()
    },
    { scope, dependencies: [enabled] },
  )

  if (!enabled) {
    return (
      <section className="bg-ink-950 py-20 md:py-28" aria-labelledby="finish-heading">
        <div className="container-page">
          <div>
            <h2 id="finish-heading" className="max-w-[24ch] font-display text-[clamp(28px,4vw,50px)] leading-[1.05] text-bone">
              One form. Four surfaces.
            </h2>
            <p className="mt-4 max-w-[38ch] text-[13.5px] leading-relaxed text-bone-muted">
              Every piece is offered in the same four finishes, applied after printing.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {finishIds.map((id) => (
              <article key={id} className="rounded-[14px] border border-hairline-dark bg-ink-900 p-5">
                <div className="relative mb-5 aspect-square overflow-hidden rounded-[10px] border border-hairline-dark">
                  <div className="ember-glow absolute inset-0 opacity-70" />
                  <div className="relative grid h-full place-items-center">
                    <div className="h-[62%] w-[52%]">
                      <Silhouette kind="bell" />
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full" style={{ background: finishSwatch[id] }} aria-hidden="true" />
                  <h3 className="font-display text-[19px] text-bone">{copy[id].title}</h3>
                </div>
                <p className="mt-2 text-[12.5px] leading-relaxed text-bone-muted">{copy[id].body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    )
  }

  const current = finishIds[active]

  return (
    <section ref={scope} className="relative bg-ink-950" aria-labelledby="finish-heading">
      <div data-finish-pin className="relative flex min-h-[100svh] items-center overflow-hidden py-20">
        <div className="container-page grid w-full grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] items-center gap-12">
          <div>
            <h2 id="finish-heading" className="max-w-[22ch] font-display text-[clamp(32px,3.6vw,52px)] leading-[1.04] text-bone">
              One form.
              <br />
              Four surfaces.
            </h2>
            <p className="mt-5 max-w-[36ch] text-[13.5px] leading-relaxed text-bone-muted">
              The same bell, finished four ways. Scroll to change the surface.
            </p>

            <div className="mt-10 flex flex-col gap-1">
              {finishIds.map((id, index) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActive(index)}
                  className={cn(
                    'group grid grid-cols-[14px_1fr] gap-4 rounded-[10px] px-3 py-3 text-left transition-colors duration-500',
                    index === active ? 'bg-ink-900' : 'hover:bg-ink-900/40',
                  )}
                  aria-pressed={index === active}
                >
                  <span
                    className={cn(
                      'mt-1.5 size-2.5 rounded-full transition-opacity duration-500',
                      index === active ? 'opacity-100' : 'opacity-45 group-hover:opacity-70',
                    )}
                    style={{ background: finishSwatch[id] }}
                    aria-hidden="true"
                  />
                  <span>
                    <span
                      className={cn(
                        'font-display text-[clamp(20px,2vw,27px)] leading-tight transition-colors duration-500',
                        index === active ? 'text-bone' : 'text-bone-muted',
                      )}
                    >
                      {copy[id].title}
                    </span>
                    <span
                      className={cn(
                        'mt-1 block overflow-hidden text-[13px] leading-relaxed transition-[max-height,opacity] duration-500',
                        index === active ? 'max-h-20 text-bone-muted opacity-100' : 'max-h-0 text-transparent opacity-0',
                      )}
                    >
                      {copy[id].body}
                    </span>
                  </span>
                </button>
              ))}
            </div>
            <p className="mt-8 max-w-[36ch] text-[12px] leading-relaxed text-bone-muted/80">
              Finishes are applied after printing. The brass is hand-polished; the stone is sanded
              and left matte. Samples are available on request.
            </p>
          </div>

          <div className="relative h-[64svh] min-h-[380px]">
            <FinishScene finish={current} />
            <div className="absolute bottom-2 left-0 flex items-baseline gap-3">
              <span className="num text-[12px] text-gold-500">
                {String(active + 1).padStart(2, '0')} / 04
              </span>
              <span className="text-[12px] text-bone-muted">{finishLabel(current)}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
