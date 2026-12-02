import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'

/** One flame. It is the only ambient light in the scene. */
export function FlameLight({ intensity = 1 }: { intensity?: number }) {
  const ref = useRef<THREE.PointLight>(null)
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    const flicker = 1 + 0.06 * Math.sin(t * 7.1) + 0.04 * Math.sin(t * 11.3 + 1.7) + 0.03 * Math.sin(t * 17.9)
    const breath = 0.94 + 0.06 * Math.sin((t * Math.PI * 2) / 6)
    if (ref.current) ref.current.intensity = 0.55 * flicker * breath * intensity
  })
  return <pointLight ref={ref} position={[0.35, 1.05, 0.9]} color="#F2A33A" distance={4.2} decay={2} />
}

export function RimLight() {
  return <pointLight position={[-1.4, 1.1, -1.1]} color="#C9A24A" intensity={0.35} distance={4} decay={2} />
}

export function FillLight() {
  return <ambientLight intensity={0.16} color="#6A5644" />
}

/** A soft key from the camera side so finishes other than brass still read. */
export function KeyLight() {
  return (
    <>
      <directionalLight position={[2.4, 2.6, 3.2]} intensity={1.5} color="#FFE2B8" />
      <directionalLight position={[-2.2, 1.4, -1.6]} intensity={0.5} color="#C9A24A" />
    </>
  )
}

/** Local environment only: emissive cards, no remote HDRI. */
export function SanctumEnvironment() {
  return (
    <Environment resolution={128} frames={1}>
      <color attach="background" args={['#0A0705']} />
      <Lightformer form="rect" intensity={1.4} color="#F2A33A" position={[1.4, 1.4, 1.6]} scale={[2.2, 0.35, 1]} />
      <Lightformer form="rect" intensity={0.5} color="#C9A24A" position={[-1.8, 0.6, 1.2]} scale={[0.3, 2.6, 1]} />
      <Lightformer form="rect" intensity={0.22} color="#7A5C18" position={[0, -0.4, -2]} scale={[3, 0.6, 1]} />
    </Environment>
  )
}

/** Drives the CSS `--flame` variable so the page glows with the render. */
export function FlameSync() {
  const { clock } = useThree()
  useEffect(() => {
    let raf = 0
    let last = 0
    const loop = () => {
      raf = requestAnimationFrame(loop)
      const t = clock.elapsedTime
      if (t - last < 0.05) return
      last = t
      const flicker = 1 + 0.06 * Math.sin(t * 7.1) + 0.04 * Math.sin(t * 11.3 + 1.7) + 0.03 * Math.sin(t * 17.9)
      const breath = 0.94 + 0.06 * Math.sin((t * Math.PI * 2) / 6)
      document.documentElement.style.setProperty('--flame', (flicker * breath).toFixed(3))
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [clock])
  return null
}

export function GroundShadow({ scale = 2.2 }: { scale?: number }) {
  return (
    <ContactShadows
      position={[0, 0.002, 0]}
      opacity={0.52}
      scale={scale}
      blur={2.6}
      far={1.6}
      resolution={256}
      color="#000000"
      frames={1}
    />
  )
}
