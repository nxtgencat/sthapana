import { useEffect, useState } from 'react'
import { boot, BOOT_FADE_MS } from './boot'

/**
 * The opening screen.
 *
 * The first paint comes from the static `#boot` markup in index.html, because React is
 * not running yet. On mount this component renders the same layout into the React tree,
 * removes the static copy, and then drives the timing: a short minimum so the opening
 * reads as intentional, and a fade out.
 *
 * A word on why not React for the very first frame: until the bundle downloads and
 * executes, there is no React to render anything. The alternative would be a blank white
 * page for that whole window, which is exactly what this replaces.
 */
export function BootScreen() {
  const [visible, setVisible] = useState(boot.isVisible())
  const [fading, setFading] = useState(false)

  useEffect(() => {
    // React has now painted the real layout; the static copy is no longer needed.
    const staticBoot = document.getElementById('boot')
    if (staticBoot) staticBoot.remove()

    const unsubscribe = boot.subscribe((next) => {
      if (next) {
        setVisible(true)
        setFading(false)
        return
      }
      setFading(true)
      window.setTimeout(() => setVisible(false), BOOT_FADE_MS)
    })

    // Hold only for whatever is left of the floor. If the bundle was slow, that is zero.
    const timer = window.setTimeout(() => boot.handOff(), boot.remainingHold(boot.elapsed()))

    return () => {
      unsubscribe()
      window.clearTimeout(timer)
    }
  }, [])

  if (!visible) return null

  return (
    <div
      className="boot-screen fixed inset-0 z-[100] flex items-center justify-center bg-white"
      data-fading={fading ? 'true' : 'false'}
      role="status"
      aria-label="Loading Srishti Artlier"
      aria-live="polite"
    >
      <div className="flex flex-col items-center gap-[26px]">
        <img
          src="/media/brand/mark.png"
          alt=""
          aria-hidden="true"
          className="boot-mark h-[72px] w-auto"
        />
        <div className="boot-rule relative h-px w-[168px] overflow-hidden rounded-full bg-[rgb(42_17_19/0.1)]">
          <span className="boot-rule-fill absolute inset-y-0 left-0 w-2/5 rounded-full" />
        </div>
        <img
          src="/media/brand/wordmark.png"
          alt=""
          aria-hidden="true"
          className="boot-name h-[44px] w-auto"
        />
      </div>
    </div>
  )
}
