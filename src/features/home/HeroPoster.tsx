import { Silhouette } from '@/ui/Placeholder'

/**
 * The poster that holds the hero's exact shape until (or instead of) WebGL.
 * It is the CSS ember glow plus an abstract lamp silhouette.
 */
export function HeroPoster() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="ember-glow absolute inset-0" aria-hidden="true" />
      <div
        className="absolute left-1/2 top-[58%] h-[3%] w-[46%] -translate-x-1/2 rounded-[50%] bg-black/55 blur-[9px]"
        aria-hidden="true"
      />
      <div className="relative z-[1] h-[72%] w-[50%] max-w-[360px]">
        <Silhouette kind="lamp" />
      </div>
      <div
        className="absolute inset-x-[18%] bottom-[12%] h-[10%] rounded-[6px] border border-gold-500/20 bg-ink-800/80"
        aria-hidden="true"
      />
    </div>
  )
}
