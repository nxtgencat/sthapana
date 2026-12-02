import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { AdaptiveDpr, PerformanceMonitor } from '@react-three/drei'
import * as THREE from 'three'

export interface SceneProps {
  children: React.ReactNode
  className?: string
  cameraPosition?: [number, number, number]
  fov?: number
  /** Called when the webgl context is lost, so the caller can fall back. */
  onContextLost?: () => void
  label: string
}

/**
 * The single canvas wrapper. Pauses rendering when off screen, caps DPR,
 * and reduces DPR when frame time slips.
 */
export function Scene({
  children,
  className,
  cameraPosition = [0, 0.72, 2.35],
  fov = 34,
  onContextLost,
  label,
}: SceneProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [dpr, setDpr] = useState(1.5)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const node = hostRef.current
    if (!node) return
    const io = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: '120px' },
    )
    io.observe(node)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!visible) return
    const onHidden = () => setVisible(document.visibilityState === 'visible')
    document.addEventListener('visibilitychange', onHidden)
    return () => document.removeEventListener('visibilitychange', onHidden)
  }, [visible])

  if (failed) {
    return <div ref={hostRef} className={className} aria-hidden="true" />
  }

  return (
    <div ref={hostRef} className={className} role="img" aria-label={label}>
      <Canvas
        shadows="basic"
        dpr={[1, dpr]}
        frameloop={visible ? 'always' : 'never'}
        camera={{ position: cameraPosition, fov, near: 0.1, far: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance', preserveDrawingBuffer: false }}
        onCreated={({ gl, scene }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping
          gl.toneMappingExposure = 1.06
          gl.shadowMap.type = THREE.PCFShadowMap
          scene.background = null
          gl.domElement.addEventListener('webglcontextlost', (event) => {
            event.preventDefault()
            setFailed(true)
            onContextLost?.()
          })
        }}
      >
        <PerformanceMonitor
          onDecline={() => setDpr((d) => Math.max(1, d - 0.25))}
          onIncline={() => setDpr((d) => Math.min(2, d + 0.25))}
        >
          <Suspense fallback={null}>{children}</Suspense>
        </PerformanceMonitor>
        <AdaptiveDpr pixelated />
      </Canvas>
    </div>
  )
}
