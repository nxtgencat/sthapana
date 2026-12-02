/**
 * Instagram glyph. Lucide removed brand icons, and a Camera or chat bubble reads wrong:
 * the camera means "photograph", the bubble means "contact". This is the Instagram
 * outline, drawn at the same 17px / 1.8 stroke as the lucide icons it sits beside.
 */
export function InstagramGlyph({ size = 17, className }: { size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}
