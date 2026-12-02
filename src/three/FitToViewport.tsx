import { useThree } from '@react-three/fiber'
import { useEffect } from 'react'
import type { PerspectiveCamera } from 'three'

/**
 * Pulls the camera back on narrow or short viewports so the whole object and
 * its plinth stay in frame instead of being cropped.
 */
export function FitToViewport({
  baseDistance,
  height = 1.15,
  margin = 1.32,
}: {
  baseDistance: number
  height?: number
  margin?: number
}) {
  const { camera, size } = useThree()

  useEffect(() => {
    const cam = camera as PerspectiveCamera
    const aspect = size.width / Math.max(1, size.height)
    const fovRad = (cam.fov * Math.PI) / 180
    const distanceForHeight = (height * margin) / (2 * Math.tan(fovRad / 2))
    const distanceForWidth = distanceForHeight / Math.max(0.55, Math.min(aspect, 1))
    const distance = Math.max(baseDistance, distanceForHeight, distanceForWidth)
    const direction = cam.position.clone().normalize()
    cam.position.copy(direction.multiplyScalar(distance))
    cam.updateProjectionMatrix()
  }, [camera, size.width, size.height, baseDistance, height, margin])

  return null
}
