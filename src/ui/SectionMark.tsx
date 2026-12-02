export function SectionMark({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 text-[11.5px] text-gold-500 ${className ?? ''}`}
    >
      <span className="inline-block h-px w-6 bg-gold-500/50" aria-hidden="true" />
      {children}
    </span>
  )
}
