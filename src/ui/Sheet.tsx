import { Drawer } from 'vaul'
import { cn } from '@/lib/cn'

export function Sheet({
  open,
  onOpenChange,
  children,
  side = 'right',
  title,
  description,
  tone = 'dark',
  className,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  children: React.ReactNode
  side?: 'right' | 'bottom'
  title: string
  description?: string
  tone?: 'dark' | 'light'
  className?: string
}) {
  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange} direction={side === 'right' ? 'right' : 'bottom'}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-50 bg-black/70" />
        <Drawer.Content
          aria-describedby={description ? undefined : undefined}
          className={cn(
            'fixed z-50 flex flex-col outline-none',
            side === 'right'
              ? 'inset-y-0 right-0 w-full max-w-[440px] rounded-l-[16px]'
              : 'inset-x-0 bottom-0 max-h-[92svh] rounded-t-[18px]',
            tone === 'dark'
              ? 'border border-hairline-dark bg-ink-950 text-bone'
              : 'border border-hairline-light bg-sandal-50 text-clay-800',
            className,
          )}
        >
          <div className="flex items-start justify-between gap-4 px-6 pb-4 pt-6">
            <div>
              <Drawer.Title
                className={cn(
                  'font-display text-[22px] leading-tight',
                  tone === 'dark' ? 'text-bone' : 'text-clay-800',
                )}
              >
                {title}
              </Drawer.Title>
              {description ? (
                <Drawer.Description
                  className={cn('mt-1 text-[13px]', tone === 'dark' ? 'text-bone-muted' : 'text-clay-600')}
                >
                  {description}
                </Drawer.Description>
              ) : null}
            </div>
            <Drawer.Close
              className={cn(
                'grid size-9 shrink-0 place-items-center rounded-full border transition-colors',
                tone === 'dark'
                  ? 'border-hairline-dark text-bone-muted hover:text-bone'
                  : 'border-hairline-light text-clay-600 hover:text-clay-800',
              )}
              aria-label="Close"
            >
              <svg viewBox="0 0 14 14" className="size-3" aria-hidden="true">
                <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
            </Drawer.Close>
          </div>
          <div className="flex-1 overflow-y-auto overscroll-contain px-6 pb-8">{children}</div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  )
}
