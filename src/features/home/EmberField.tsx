import { useEffect, useRef } from 'react'
import { useReducedMotion } from '@/motion/useReducedMotion'
import { cn } from '@/lib/cn'

interface Ember {
  x: number
  y: number
  vy: number
  vx: number
  r: number
  life: number
  max: number
  hue: number
}

/**
 * At most 60 embers, 20 on small screens. Canvas 2D, paused when off screen,
 * skipped entirely with reduced motion.
 */
export function EmberField({
  className,
  count,
  intensity = 1,
}: {
  className?: string
  count?: number
  intensity?: number
}) {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let width = 0
    let height = 0
    let raf = 0
    let running = true
    const total = count ?? (window.innerWidth < 640 ? 20 : 60)
    const embers: Ember[] = []

    function resize() {
      if (!canvas) return
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    function spawn(initial = false): Ember {
      const max = 2.4 + Math.random() * 3.6
      return {
        x: width * (0.3 + Math.random() * 0.55),
        y: initial ? Math.random() * height : height + 8,
        vy: -(6 + Math.random() * 16),
        vx: -3 + Math.random() * 6,
        r: 0.6 + Math.random() * 1.5,
        life: 0,
        max,
        hue: 26 + Math.random() * 14,
      }
    }

    resize()
    for (let i = 0; i < total; i++) embers.push(spawn(true))

    let last = performance.now()
    function frame(now: number) {
      if (!running) return
      raf = requestAnimationFrame(frame)
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      ctx!.clearRect(0, 0, width, height)
      for (let i = 0; i < embers.length; i++) {
        const e = embers[i]
        e.life += dt
        e.x += e.vx * dt * 6
        e.y += e.vy * dt
        if (e.life > e.max || e.y < -12) {
          embers[i] = spawn()
          continue
        }
        const t = e.life / e.max
        const alpha = Math.sin(Math.PI * t) * 0.32 * intensity
        const grad = ctx!.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.r * 4)
        grad.addColorStop(0, `hsla(${e.hue}, 92%, 68%, ${alpha})`)
        grad.addColorStop(1, `hsla(${e.hue}, 92%, 55%, 0)`)
        ctx!.fillStyle = grad
        ctx!.beginPath()
        ctx!.arc(e.x, e.y, e.r * 4, 0, Math.PI * 2)
        ctx!.fill()
      }
    }
    raf = requestAnimationFrame(frame)

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (!running) {
          running = true
          last = performance.now()
          raf = requestAnimationFrame(frame)
        }
      } else {
        running = false
        cancelAnimationFrame(raf)
      }
    })
    io.observe(canvas)

    const onResize = () => resize()
    window.addEventListener('resize', onResize)
    return () => {
      running = false
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('resize', onResize)
    }
  }, [reduced, count, intensity])

  if (reduced) return null
  return <canvas ref={ref} className={cn('pointer-events-none', className)} aria-hidden="true" />
}
