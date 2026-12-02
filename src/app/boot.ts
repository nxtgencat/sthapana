/**
 * Boot screen coordination.
 *
 * The static markup in `index.html` exists only so the first frame paints before the
 * JavaScript bundle has arrived. React is not running until then, so it cannot render that
 * first frame. On mount, `<BootScreen />` renders the identical layout into the React tree,
 * removes the static copy, and owns everything from that point: the animation, the minimum
 * hold and the hand-off.
 *
 * Timing rule, and the reason this never feels slow: the hold is a *floor*, never an
 * addition. The screen lifts when the app is ready, unless that happened sooner than the
 * floor. A slow bundle has already used the time up, so nothing is added on top.
 */

export const BOOT_MIN_MS = 1250
export const BOOT_FADE_MS = 480

const bootStartedAt = typeof performance !== 'undefined' ? performance.now() : 0

type Listener = (visible: boolean) => void

let visible = true
const listeners = new Set<Listener>()

function emit() {
  listeners.forEach((fn) => fn(visible))
}

export const boot = {
  /** How long the boot screen has been on screen. */
  elapsed: () => (typeof performance !== 'undefined' ? performance.now() : 0) - bootStartedAt,
  isVisible: () => visible,
  subscribe(fn: Listener) {
    listeners.add(fn)
    return () => listeners.delete(fn)
  },
  /** Called by React once the first app paint has happened. */
  handOff() {
    if (!visible) return
    visible = false
    emit()
  },
  /**
   * How much longer to hold, given how long the wait already was.
   * Only ever shortens: a 3 s load gets no extra pause at all.
   */
  remainingHold(elapsedMs: number): number {
    return Math.max(0, BOOT_MIN_MS - elapsedMs)
  },
}
