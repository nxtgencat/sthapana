import { useEffect, useRef } from 'react'
import { useReducedMotion } from '@/motion/useReducedMotion'

interface Petal {
  x: number
  y: number
  vy: number
  vx: number
  rot: number
  vr: number
  size: number
  hue: number
  life: number
  max: number
}

/** At most 18 petals, falling once, gone within four seconds. Off with reduced motion. */
export function PetalFall() {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const rect = canvas.getBoundingClientRect()
    canvas.width = rect.width * dpr
    canvas.height = rect.height * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    const petals: Petal[] = Array.from({ length: 18 }).map(() => ({
      x: Math.random() * rect.width,
      y: -20 - Math.random() * 120,
      vy: 26 + Math.random() * 26,
      vx: -12 + Math.random() * 24,
      rot: Math.random() * Math.PI * 2,
      vr: -1.4 + Math.random() * 2.8,
      size: 4 + Math.random() * 4,
      hue: 18 + Math.random() * 16,
      life: 0,
      max: 3.4,
    }))

    let raf = 0
    let last = performance.now()
    let stopped = false
    function frame(now: number) {
      if (stopped) return
      const dt = Math.min(0.04, (now - last) / 1000)
      last = now
      ctx!.clearRect(0, 0, rect.width, rect.height)
      let alive = false
      for (const p of petals) {
        p.life += dt
        if (p.life >= p.max) continue
        alive = true
        p.y += p.vy * dt
        p.x += p.vx * dt
        p.rot += p.vr * dt
        const alpha = Math.min(1, (p.max - p.life) / 1.2) * 0.5
        ctx!.save()
        ctx!.translate(p.x, p.y)
        ctx!.rotate(p.rot)
        ctx!.fillStyle = `hsla(${p.hue}, 62%, 58%, ${alpha})`
        ctx!.beginPath()
        ctx!.ellipse(0, 0, p.size, p.size * 0.5, 0, 0, Math.PI * 2)
        ctx!.fill()
        ctx!.restore()
      }
      if (alive) raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => {
      stopped = true
      cancelAnimationFrame(raf)
    }
  }, [reduced])

  if (reduced) return null
  return <canvas ref={ref} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />
}
