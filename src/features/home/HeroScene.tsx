import { Scene } from '@/three/Scene'
import { FillLight, FlameLight, FlameSync, KeyLight, GroundShadow, RimLight, SanctumEnvironment } from '@/three/Lighting'
import { FitToViewport } from '@/three/FitToViewport'
import { Pedestal } from '@/three/Pedestal'
import { ProceduralObject } from '@/three/ProceduralObject'
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Group } from 'three'

function SlowTurn({ children }: { children: React.ReactNode }) {
  const ref = useRef<Group>(null)
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.12
  })
  return <group ref={ref}>{children}</group>
}

export default function HeroScene() {
  return (
    <Scene
      className="h-full w-full"
      label="A standing lamp on a plinth, lit by a single flame and slowly turning."
      cameraPosition={[0, 0.36, 3.6]}
      fov={30}
    >
      <FillLight />
      <KeyLight />
      <FlameLight intensity={1.15} />
      <RimLight />
      <SanctumEnvironment />
      <FlameSync />
      <FitToViewport baseDistance={3.4} height={1.4} margin={1.55} />
      <group position={[0, -0.42, 0]} scale={1.02}>
        <SlowTurn>
          <ProceduralObject kind="lamp" finish="antique-brass" flame />
        </SlowTurn>
        <Pedestal height={0.1} radius={0.42} />
        <GroundShadow scale={1.5} />
      </group>
    </Scene>
  )
}
