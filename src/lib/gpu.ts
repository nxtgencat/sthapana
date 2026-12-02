export interface Capabilities {
  webgl: boolean
  reducedMotion: boolean
  saveData: boolean
  lowEnd: boolean
  canRender3d: boolean
  reason: string
}

let cached: Capabilities | null = null

export function detectCapabilities(): Capabilities {
  if (cached) return cached
  if (typeof window === 'undefined') {
    return {
      webgl: false,
      reducedMotion: false,
      saveData: false,
      lowEnd: false,
      canRender3d: false,
      reason: 'server',
    }
  }
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection
  const saveData = Boolean(conn?.saveData) || conn?.effectiveType === '2g' || conn?.effectiveType === 'slow-2g'
  const cores = navigator.hardwareConcurrency ?? 8
  const coarse = window.matchMedia('(pointer: coarse)').matches
  const lowEnd = coarse && cores <= 4
  const webgl = supportsWebgl()

  let reason = ''
  if (!webgl) reason = 'no-webgl'
  else if (reducedMotion) reason = 'reduced-motion'
  else if (saveData) reason = 'save-data'
  else if (lowEnd) reason = 'low-end'

  cached = {
    webgl,
    reducedMotion,
    saveData,
    lowEnd,
    canRender3d: webgl && !reducedMotion && !saveData && !lowEnd,
    reason,
  }
  return cached
}

function supportsWebgl(): boolean {
  try {
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('webgl2') ?? canvas.getContext('webgl')
    if (!ctx) return false
    const lose = (ctx as WebGLRenderingContext).getExtension('WEBGL_lose_context')
    lose?.loseContext()
    return true
  } catch {
    return false
  }
}

/** For tests and for the quality pass to force the fallback. */
export function resetCapabilities(): void {
  cached = null
}

export function force3dOff(): void {
  cached = {
    webgl: false,
    reducedMotion: true,
    saveData: false,
    lowEnd: false,
    canRender3d: false,
    reason: 'forced',
  }
}
