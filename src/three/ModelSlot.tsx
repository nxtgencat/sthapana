import { useGLTF } from '@react-three/drei'
import { useEffect } from 'react'
import { useThree } from '@react-three/fiber'
import type { FinishId, ProceduralKind } from '@/data/schemas'
import { ProceduralObject } from './ProceduralObject'

/**
 * Renders the real GLB when the fixture points at one, otherwise the procedural stand-in.
 * To swap: drop the model at public/models/<slug>.glb and set `model` in the product fixture.
 */
function Glb({ url }: { url: string }) {
  const { scene } = useGLTF(url)
  const { invalidate } = useThree()

  useEffect(() => {
    scene.traverse((child) => {
      if ((child as import('three').Mesh).isMesh) {
        const mesh = child as import('three').Mesh
        mesh.castShadow = true
        mesh.receiveShadow = true
      }
    })
    invalidate()
    return () => {
      // GLTF loading is cached by drei; dispose only when the url leaves the cache.
    }
  }, [scene, invalidate])

  return <primitive object={scene} />
}

export function ModelSlot({
  model,
  procedural,
  finish,
  flame,
}: {
  model: string | null
  procedural: ProceduralKind
  finish: FinishId
  flame?: boolean
}) {
  if (model) {
    return <Glb url={model} />
  }
  return <ProceduralObject kind={procedural} finish={finish} flame={flame} />
}
