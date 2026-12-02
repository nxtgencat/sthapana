import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { FinishId, ProceduralKind } from '@/data/schemas'
import { finishes } from './materials'

/**
 * Abstract, faceless forms built from lathe profiles, an extruded plate and a
 * stacked silhouette. No deity likeness is attempted by design.
 */
type LatheKind = Exclude<ProceduralKind, 'plate'>

const profiles: Record<LatheKind, [number, number][]> = {
  diya: [
    [0.0, 0.0],
    [0.34, 0.0],
    [0.37, 0.02],
    [0.35, 0.045],
    [0.2, 0.07],
    [0.12, 0.095],
    [0.1, 0.14],
    [0.18, 0.2],
    [0.32, 0.29],
    [0.4, 0.4],
    [0.42, 0.48],
    [0.4, 0.52],
    [0.36, 0.52],
    [0.32, 0.44],
    [0.24, 0.33],
    [0.14, 0.25],
    [0.0, 0.22],
  ],
  lamp: [
    [0.0, 0.0],
    [0.3, 0.0],
    [0.32, 0.02],
    [0.26, 0.045],
    [0.13, 0.075],
    [0.085, 0.11],
    [0.075, 0.22],
    [0.1, 0.3],
    [0.075, 0.36],
    [0.045, 0.52],
    [0.045, 0.6],
    [0.055, 0.63],
    [0.075, 0.655],
    [0.09, 0.675],
    [0.075, 0.69],
    [0.05, 0.7],
    [0.05, 0.72],
    [0.12, 0.76],
    [0.3, 0.83],
    [0.36, 0.875],
    [0.355, 0.9],
    [0.3, 0.9],
    [0.24, 0.875],
    [0.17, 0.845],
    [0.1, 0.825],
    [0.0, 0.82],
  ],
  bell: [
    [0.0, 0.005],
    [0.4, 0.0],
    [0.415, 0.02],
    [0.41, 0.05],
    [0.39, 0.1],
    [0.36, 0.18],
    [0.33, 0.28],
    [0.29, 0.38],
    [0.25, 0.47],
    [0.21, 0.55],
    [0.18, 0.62],
    [0.163, 0.68],
    [0.158, 0.72],
    [0.175, 0.755],
    [0.19, 0.775],
    [0.175, 0.795],
    [0.13, 0.81],
    [0.075, 0.84],
    [0.055, 0.875],
    [0.058, 0.9],
    [0.035, 0.915],
    [0.0, 0.925],
  ],
  kalash: [
    [0.0, 0.0],
    [0.24, 0.0],
    [0.26, 0.04],
    [0.34, 0.07],
    [0.35, 0.13],
    [0.28, 0.19],
    [0.32, 0.27],
    [0.39, 0.42],
    [0.37, 0.58],
    [0.29, 0.7],
    [0.19, 0.76],
    [0.13, 0.8],
    [0.18, 0.85],
    [0.12, 0.88],
    [0.07, 0.94],
    [0.11, 0.98],
    [0.05, 1.0],
    [0.0, 1.0],
  ],
  stack: [
    [0.0, 0.0],
    [0.36, 0.0],
    [0.38, 0.022],
    [0.33, 0.055],
    [0.27, 0.11],
    [0.245, 0.19],
    [0.24, 0.28],
    [0.215, 0.36],
    [0.17, 0.43],
    [0.155, 0.5],
    [0.175, 0.57],
    [0.195, 0.63],
    [0.185, 0.69],
    [0.155, 0.75],
    [0.145, 0.82],
    [0.155, 0.88],
    [0.125, 0.93],
    [0.075, 0.97],
    [0.0, 0.99],
  ],
}

function buildGeometry(kind: ProceduralKind): THREE.BufferGeometry {
  if (kind === 'plate') {
    const shape = new THREE.Shape()
    shape.absarc(0, 0, 0.52, 0, Math.PI * 2, false)
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.04,
      bevelEnabled: true,
      bevelThickness: 0.014,
      bevelSize: 0.014,
      bevelSegments: 3,
      curveSegments: 64,
    })
    geo.rotateX(-Math.PI / 2)
    geo.translate(0, 0.02, 0)
    return geo
  }
  const points = profiles[kind].map(([x, y]) => new THREE.Vector2(Math.max(x, 0.0001), y))
  const geo = new THREE.LatheGeometry(points, 96)
  geo.computeVertexNormals()
  return geo
}

/** Two offset seated silhouettes, so a "pair" reads as two objects, not one. */
function PairForms({ finish }: { finish: FinishId }) {
  const spec = finishes[finish]
  const material = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: spec.color,
        metalness: spec.metalness,
        roughness: spec.roughness,
        clearcoat: spec.clearcoat,
        clearcoatRoughness: spec.clearcoatRoughness,
        sheen: spec.sheen,
        sheenColor: new THREE.Color(spec.sheenColor),
        emissive: new THREE.Color(spec.emissive),
        emissiveIntensity: spec.emissiveIntensity,
      }),
    [spec],
  )
  const geometry = useMemo(() => {
    const points = profiles.stack.map(([x, y]) => new THREE.Vector2(Math.max(x, 0.0001), y))
    const geo = new THREE.LatheGeometry(points, 64)
    geo.computeVertexNormals()
    return geo
  }, [])
  return (
    <group>
      <mesh geometry={geometry} material={material} position={[-0.19, 0, 0.06]} scale={0.78} castShadow receiveShadow />
      <mesh geometry={geometry} material={material} position={[0.19, 0, 0.06]} scale={0.78} castShadow receiveShadow />
    </group>
  )
}

function Flammable({ intensity = 1, flameY = 0.42 }: { intensity?: number; flameY?: number }) {
  const ref = useRef<THREE.PointLight>(null)
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    const flicker = 1 + 0.06 * Math.sin(t * 7.1) + 0.04 * Math.sin(t * 11.3 + 1.7) + 0.03 * Math.sin(t * 17.9)
    const breath = 0.94 + 0.06 * Math.sin((t * Math.PI * 2) / 6)
    if (ref.current) ref.current.intensity = 0.55 * flicker * breath * intensity
  })
  return (
    <group position={[0, flameY, 0.09]}>
      <pointLight ref={ref} color="#E8871E" distance={2.2} decay={2} castShadow />
      <mesh>
        <sphereGeometry args={[0.014, 10, 10]} />
        <meshBasicMaterial color="#F2A33A" />
      </mesh>
    </group>
  )
}

export function ProceduralObject({
  kind,
  finish,
  flame = false,
}: {
  kind: ProceduralKind
  finish: FinishId
  flame?: boolean
}) {
  const geometry = useMemo(() => buildGeometry(kind), [kind])
  const spec = finishes[finish]
  const material = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: spec.color,
        metalness: spec.metalness,
        roughness: spec.roughness,
        clearcoat: spec.clearcoat,
        clearcoatRoughness: spec.clearcoatRoughness,
        sheen: spec.sheen,
        sheenColor: new THREE.Color(spec.sheenColor),
        emissive: new THREE.Color(spec.emissive),
        emissiveIntensity: spec.emissiveIntensity,
      }),
    [spec],
  )

  return (
    <group>
      {kind === 'stack' ? (
        <PairForms finish={finish} />
      ) : (
        <mesh geometry={geometry} material={material} castShadow receiveShadow />
      )}
      {kind === 'diya' || kind === 'lamp' ? (
        <>
          <Flammable intensity={flame ? 1 : 0} flameY={kind === 'lamp' ? 0.845 : 0.46} />
          <mesh
            position={[0, kind === 'lamp' ? 0.815 : 0.505, kind === 'lamp' ? 0.1 : 0.035]}
            rotation={[-0.08, 0, 0]}
          >
            <coneGeometry args={[0.022, 0.075, 12, 1, true]} />
            <meshBasicMaterial color="#F2A33A" transparent opacity={0.9} side={THREE.DoubleSide} />
          </mesh>
        </>
      ) : null}
      {kind === 'bell' ? (
        <group position={[0, 0.945, 0]}>
          <mesh>
            <torusGeometry args={[0.035, 0.011, 8, 24]} />
            <meshStandardMaterial color="#B98A3E" metalness={0.9} roughness={0.42} />
          </mesh>
          <mesh position={[0, -0.028, 0]}>
            <sphereGeometry args={[0.045, 16, 16]} />
            <meshStandardMaterial color="#2A1B16" metalness={0.7} roughness={0.4} />
          </mesh>
        </group>
      ) : null}
      {kind === 'plate' ? (
        <group>
          {[0.17, 0.3, 0.42].map((r, i) => (
            <mesh key={r} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.062, 0]}>
              <torusGeometry args={[r, 0.003, 5, 80]} />
              <meshStandardMaterial
                color={finish === 'ivory-stone' ? '#8A6A2A' : '#E4C98A'}
                metalness={0.85}
                roughness={0.4}
                transparent
                opacity={0.4 - i * 0.06}
              />
            </mesh>
          ))}
        </group>
      ) : null}
    </group>
  )
}
