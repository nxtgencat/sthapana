import { CAMERA } from '@/three/materials'

/** Keeps the object framed with headroom at any aspect ratio. */
export function fitCamera(sizeInches: number): {
  position: [number, number, number]
  fov: number
  target: [number, number, number]
} {
  const objectHeight = 0.92 * (0.72 + sizeInches * 0.048)
  const distance = Math.max(2.6, objectHeight * 3.4)
  const elevation = 0.22
  return {
    position: [0, 0.18 + elevation, distance],
    fov: 32,
    target: [0, 0.18, 0],
  }
}

export const DEFAULT_VIEW = {
  position: [0, CAMERA.position[1], CAMERA.position[2]] as [number, number, number],
  fov: CAMERA.fov,
  target: CAMERA.target,
}
