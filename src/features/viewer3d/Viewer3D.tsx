import { Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { OrbitControls } from '@react-three/drei'
import type { ComponentRef } from 'react'
import { Spherical, Vector3 } from 'three'
import { Maximize2, RotateCcw, Ruler } from 'lucide-react'
import type { FinishId, ProceduralKind } from '@/data/schemas'
import { CAMERA } from '@/three/materials'
import { fitCamera } from '@/three/framing'
import { Scene } from '@/three/Scene'
import { ModelSlot } from '@/three/ModelSlot'
import { Pedestal } from '@/three/Pedestal'
import { FillLight, FlameLight, GroundShadow, KeyLight, RimLight, SanctumEnvironment } from '@/three/Lighting'
import { cn } from '@/lib/cn'
import { ViewerPoster } from './ViewerPoster'
import { ScaleReference, ViewerControlsHint } from './ScaleReference'

export function Viewer3D({
  name,
  model,
  procedural,
  finish,
  sizeInches,
  dimensions,
  forceFallback,
  onFallback,
  className,
  autoRotate = true,
}: {
  name: string
  model: string | null
  procedural: ProceduralKind
  finish: FinishId
  sizeInches: number
  dimensions: string
  forceFallback?: boolean
  onFallback?: () => void
  className?: string
  autoRotate?: boolean
}) {
  const controlsRef = useRef<ComponentRef<typeof OrbitControls> | null>(null)
  const [showScale, setShowScale] = useState(false)
  const [interacted, setInteracted] = useState(false)
  const [failed, setFailed] = useState(false)
  const hostRef = useRef<HTMLDivElement>(null)

  const reset = useCallback(() => {
    controlsRef.current?.reset()
  }, [])

  const fullscreen = useCallback(() => {
    const node = hostRef.current
    if (!node) return
    if (document.fullscreenElement) void document.exitFullscreen()
    else void node.requestFullscreen?.()
  }, [])

  const label = `${name}. Interactive 3D view. Finish: ${finish.replace(/-/g, ' ')}. Height ${dimensions}.`
  const framed = fitCamera(sizeInches)

  useEffect(() => {
    const node = hostRef.current
    if (!node || forceFallback || failed) return
    const onKey = (event: KeyboardEvent) => {
      const controls = controlsRef.current
      if (!controls) return
      const camera = controls.object
      const target = controls.target
      const offset = camera.position.clone().sub(target)
      const spherical = new Spherical().setFromVector3(offset)
      switch (event.key) {
        case 'ArrowLeft':
        case 'ArrowRight':
        case 'ArrowUp':
        case 'ArrowDown': {
          event.preventDefault()
          if (event.key === 'ArrowLeft') spherical.theta -= 0.14
          if (event.key === 'ArrowRight') spherical.theta += 0.14
          if (event.key === 'ArrowUp') spherical.phi -= 0.1
          if (event.key === 'ArrowDown') spherical.phi += 0.1
          spherical.phi = Math.min(CAMERA.maxPolar, Math.max(CAMERA.minPolar, spherical.phi))
          const next = new Vector3().setFromSpherical(spherical)
          camera.position.copy(target).add(next)
          camera.lookAt(target)
          controls.update()
          setInteracted(true)
          break
        }
        case '+':
        case '=':
        case '-':
        case '_': {
          event.preventDefault()
          const factor = event.key === '+' || event.key === '=' ? 0.92 : 1.08
          spherical.radius = Math.min(
            CAMERA.maxDistance,
            Math.max(CAMERA.minDistance, spherical.radius * factor),
          )
          const next = new Vector3().setFromSpherical(spherical)
          camera.position.copy(target).add(next)
          camera.lookAt(target)
          controls.update()
          setInteracted(true)
          break
        }
        case 'r':
        case 'R':
          event.preventDefault()
          controls.reset()
          setInteracted(false)
          break
        default:
          break
      }
    }
    node.addEventListener('keydown', onKey)
    return () => node.removeEventListener('keydown', onKey)
  }, [forceFallback, failed])

  if (forceFallback || failed) {
    return (
      <div className={cn('relative', className)}>
        <ViewerPoster kind={procedural} name={name} sizeInches={sizeInches} note={failed ? 'The 3D view is unavailable right now. Photo placeholders are shown instead.' : undefined} />
      </div>
    )
  }

  return (
    <div
      ref={hostRef}
      className={cn('relative touch-pan-y', className)}
      tabIndex={0}
      aria-label="3D viewer. Arrow keys rotate, plus and minus zoom, R resets."
    >
      <Scene
        className="absolute inset-0"
        label={label}
        cameraPosition={framed.position}
        fov={framed.fov}
        onContextLost={() => {
          setFailed(true)
          onFallback?.()
        }}
      >
        <FillLight />
        <KeyLight />
        <FlameLight />
        <RimLight />
        <SanctumEnvironment />
        <group position={[0, -0.28, 0]} scale={0.88}>
          <ModelSlot model={model} procedural={procedural} finish={finish} flame />
          <Pedestal height={0.1} radius={0.42} />
          <GroundShadow scale={1.6} />
        </group>
        <OrbitControls
          ref={controlsRef}
          enablePan={false}
          enableDamping
          dampingFactor={0.075}
          minPolarAngle={CAMERA.minPolar}
          maxPolarAngle={CAMERA.maxPolar}
          minDistance={CAMERA.minDistance}
          maxDistance={CAMERA.maxDistance}
          target={framed.target}
          autoRotate={autoRotate && !interacted}
          autoRotateSpeed={0.55}
          onStart={() => setInteracted(true)}
          makeDefault
        />
      </Scene>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-3 p-4">
        <ViewerControlsHint />
        <div className="pointer-events-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={reset}
            className="grid size-9 place-items-center rounded-full border border-hairline-dark bg-ink-950/70 text-bone-muted transition-colors hover:text-bone"
            aria-label="Reset the view"
          >
            <RotateCcw size={14} strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={() => setShowScale((v) => !v)}
            aria-pressed={showScale}
            className={cn(
              'grid size-9 place-items-center rounded-full border bg-ink-950/70 transition-colors',
              showScale
                ? 'border-gold-500/60 text-gold-300'
                : 'border-hairline-dark text-bone-muted hover:text-bone',
            )}
            aria-label="Toggle scale reference"
          >
            <Ruler size={14} strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={fullscreen}
            className="grid size-9 place-items-center rounded-full border border-hairline-dark bg-ink-950/70 text-bone-muted transition-colors hover:text-bone"
            aria-label="Fullscreen"
          >
            <Maximize2 size={14} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {showScale ? <ScaleReference sizeInches={sizeInches} dimensions={dimensions} /> : null}
      <p className="sr-only">
        Use the arrow keys to rotate, plus and minus to zoom, and R to reset. The object cannot be viewed from below.
      </p>
      <div className="sr-only" aria-live="polite">
        {interacted ? 'Manual view active.' : 'Auto rotating until you interact.'}
      </div>
    </div>
  )
}

export function ViewerSuspense(props: React.ComponentProps<typeof Viewer3D>) {
  return (
    <Suspense fallback={<ViewerPoster kind={props.procedural} name={props.name} sizeInches={props.sizeInches} />}>
      <Viewer3D {...props} />
    </Suspense>
  )
}

export { CAMERA }
export type { FinishId, ProceduralKind }
export { OrbitControls }
