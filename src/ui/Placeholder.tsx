import { cn } from '@/lib/cn'

/**
 * Abstract, faceless silhouettes used wherever a photograph will later go.
 * Drawn as single-weight line work so they read as stand-ins, not illustrations.
 */
export function Silhouette({
  kind,
  className,
  tone = 'dark',
}: {
  kind: 'diya' | 'lamp' | 'bell' | 'kalash' | 'plate' | 'stack'
  className?: string
  tone?: 'dark' | 'light'
}) {
  const stroke = tone === 'dark' ? '#E4C98A' : '#7A5C18'
  const fill = tone === 'dark' ? 'rgba(228,201,138,0.05)' : 'rgba(122,92,24,0.045)'
  const soft = tone === 'dark' ? 'rgba(228,201,138,0.30)' : 'rgba(122,92,24,0.28)'

  return (
    <svg
      viewBox="0 0 200 240"
      className={cn('h-full w-full', className)}
      aria-hidden="true"
      fill="none"
      stroke={stroke}
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
    >
      {/* ground line */}
      <path d={kind === 'plate' ? 'M52 196h96' : 'M62 200h76'} stroke={soft} />

      {kind === 'diya' && (
        <g>
          <path
            d="M44 158c0 6 4 10 10 12 10 4 26 6 46 6s36-2 46-6c6-2 10-6 10-12 0-7-6-11-14-14l-42-14-42 14c-8 3-14 7-14 14Z"
            fill={fill}
          />
          <path d="M50 150c14 5 30 7 50 7s36-2 50-7" stroke={soft} />
          <path d="M150 146c6-1 9-3 9-6 0-4-5-6-10-7" stroke={soft} />
          <path d="M100 128c0-8 3-12 3-18 0 6 6 10 6 18" />
          <path d="M103 108c-2-5-1-9 1-13 2 4 3 9-1 13Z" fill={stroke} fillOpacity="0.22" stroke="none" />
          <path d="M100 100v-6" stroke={soft} />
        </g>
      )}

      {kind === 'lamp' && (
        <g>
          <path d="M70 196c0 3 13 5 30 5s30-2 30-5" fill={fill} />
          <path d="M100 196v-26" stroke={soft} />
          <path d="M84 170c0-8 7-13 16-13s16 5 16 13" fill={fill} />
          <path d="M100 157v-14" stroke={soft} />
          <path d="M78 128c0 8 10 13 22 13s22-5 22-13c0-9-22-21-22-21s-22 12-22 21Z" fill={fill} />
          <path d="M100 118c0-6 3-9 3-13 0 4 4 7 4 13" stroke={soft} />
          <path d="M78 128c0 3 2 5 5 7" stroke={soft} />
          <path d="M122 128c0 3-2 5-5 7" stroke={soft} />
        </g>
      )}

      {kind === 'bell' && (
        <g>
          <path d="M100 48v10" />
          <path d="M86 58c0-5 6-8 14-8s14 3 14 8" fill={fill} />
          <path
            d="M70 172c0-52 9-92 30-104 21 12 30 52 30 104"
            fill={fill}
          />
          <path d="M70 172c0 6 13 9 30 9s30-3 30-9" fill={fill} />
          <path d="M100 181v14" stroke={soft} />
          <circle cx="100" cy="199" r="4" fill={fill} />
          <path d="M78 120c6-4 14-6 22-6s16 2 22 6" stroke={soft} />
        </g>
      )}

      {kind === 'kalash' && (
        <g>
          <path d="M100 58v8" />
          <path d="M93 55c0-4 3-6 7-6s7 2 7 6" fill={fill} />
          <path d="M82 90c0-12 8-20 18-20s18 8 18 20" fill={fill} />
          <path d="M76 96c0-9 5-14 12-14 6 13 18 13 24 0 7 0 12 5 12 14" stroke={soft} />
          <path
            d="M72 112c0-11 12-18 28-18s28 7 28 18c0 34-12 58-28 58s-28-24-28-58Z"
            fill={fill}
          />
          <path d="M84 164c5 4 10 6 16 6s11-2 16-6" stroke={soft} />
          <path d="M72 112c0-6 4-10 9-13" stroke={soft} />
        </g>
      )}

      {kind === 'plate' && (
        <g>
          <ellipse cx="100" cy="128" rx="58" ry="58" fill={fill} />
          <ellipse cx="100" cy="128" rx="44" ry="44" stroke={soft} />
          <ellipse cx="100" cy="128" rx="26" ry="26" stroke={soft} />
          <path d="M100 78l9 22 22 9-22 9-9 22-9-22-22-9 22-9Z" stroke={soft} />
          <circle cx="100" cy="128" r="4" fill={stroke} fillOpacity="0.4" stroke="none" />
        </g>
      )}

      {kind === 'stack' && (
        <g>
          <path d="M64 190c0-6 16-10 36-10s36 4 36 10" fill={fill} />
          <path d="M70 190v-18c0-8 13-14 30-14s30 6 30 14v18" fill={fill} />
          <path d="M82 158c0-26 8-44 18-44s18 18 18 44" fill={fill} />
          <path d="M90 114c0-12 4-20 10-20s10 8 10 20" fill={fill} />
          <path d="M96 94c0-6 2-10 4-10s4 4 4 10" fill={fill} />
          <path d="M70 172c8-3 18-5 30-5s22 2 30 5" stroke={soft} />
        </g>
      )}
    </svg>
  )
}

export function MediaPlaceholder({
  kind,
  tone = 'dark',
  label,
  className,
  aspect = 'square',
  objectScale = 0.62,
  src,
  alt,
}: {
  kind: 'diya' | 'lamp' | 'bell' | 'kalash' | 'plate' | 'stack'
  tone?: 'dark' | 'light'
  label?: string
  className?: string
  aspect?: 'square' | 'portrait' | 'wide' | 'tall'
  objectScale?: number
  /** Real product photograph. When present it replaces the SVG stand-in. */
  src?: string | null
  alt?: string
}) {
  const aspects = {
    square: 'aspect-square',
    portrait: 'aspect-[4/5]',
    wide: 'aspect-[16/10]',
    tall: 'aspect-[3/4]',
  }
  return (
    <div
      className={cn(
        'relative isolate flex items-center justify-center overflow-hidden',
        aspects[aspect],
        tone === 'dark' ? 'bg-ink-900' : 'bg-sandal-100',
        className,
      )}
    >
      {src ? (
        <img
          src={src}
          alt={alt ?? ''}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: 'center 42%' }}
        />
      ) : (
        <>
          {tone === 'dark' ? (
            <div className="ember-glow absolute inset-0 opacity-80" aria-hidden="true" />
          ) : null}
          <div className="relative" style={{ height: `${objectScale * 100}%`, width: '46%' }}>
            <Silhouette kind={kind} tone={tone} />
          </div>
        </>
      )}
      {label ? (
        <span
          className={cn(
            'absolute bottom-3 left-3 rounded-full border px-2 py-0.5 text-[11px]',
            tone === 'dark'
              ? 'border-hairline-dark bg-ink-950/70 text-bone-muted'
              : 'border-hairline-light bg-sandal-50/85 text-clay-600',
          )}
        >
          {label}
        </span>
      ) : null}
    </div>
  )
}
