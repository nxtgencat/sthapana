import { useMemo } from 'react'
import * as THREE from 'three'

/** A low dark plinth with a gold hairline edge and a soft contact shadow. */
export function Pedestal({ height = 0.16, radius = 0.86 }: { height?: number; radius?: number }) {
  const hairline = useMemo(() => {
    const geo = new THREE.TorusGeometry(radius * 0.995, 0.003, 5, 160)
    geo.rotateX(Math.PI / 2)
    return geo
  }, [radius])

  return (
    <group position={[0, -height / 2 - 0.055, 0]}>
      <mesh receiveShadow>
        <cylinderGeometry args={[radius, radius * 1.015, height, 96]} />
        <meshStandardMaterial color="#231611" metalness={0.15} roughness={0.66} />
      </mesh>
      <mesh position={[0, height / 2 + 0.0015, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[radius * 0.99, 96]} />
        <meshStandardMaterial color="#2A1B16" metalness={0.12} roughness={0.54} />
      </mesh>
      <mesh geometry={hairline} position={[0, height / 2 + 0.004, 0]}>
        <meshBasicMaterial color="#C9A24A" transparent opacity={0.42} />
      </mesh>
    </group>
  )
}
