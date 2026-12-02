import { Dialog as DialogPrimitive } from 'radix-ui'
import { X } from 'lucide-react'
import { cn } from '@/lib/cn'

export const Dialog = DialogPrimitive.Root
export const DialogTrigger = DialogPrimitive.Trigger
export const DialogClose = DialogPrimitive.Close
export const DialogTitle = DialogPrimitive.Title
export const DialogDescription = DialogPrimitive.Description

export function DialogContent({
  children,
  className,
  tone = 'dark',
  hideClose,
}: {
  children: React.ReactNode
  className?: string
  tone?: 'dark' | 'light'
  hideClose?: boolean
}) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/70 backdrop-blur-[2px] data-[state=closed]:opacity-0 data-[state=open]:opacity-100 transition-opacity duration-200" />
      <DialogPrimitive.Content
        className={cn(
          'fixed left-1/2 top-1/2 z-50 w-[calc(100vw-32px)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-[14px] p-6 shadow-deep',
          'data-[state=open]:animate-in',
          tone === 'dark'
            ? 'border border-hairline-dark bg-ink-900 text-bone'
            : 'border border-hairline-light bg-sandal-50 text-clay-800',
          className,
        )}
      >
        {children}
        {hideClose ? null : (
          <DialogPrimitive.Close
            className={cn(
              'absolute right-4 top-4 grid size-9 place-items-center rounded-full transition-colors',
              tone === 'dark' ? 'text-bone-muted hover:bg-ink-800 hover:text-bone' : 'text-clay-600 hover:bg-sandal-100',
            )}
            aria-label="Close"
          >
            <X size={16} strokeWidth={1.5} />
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  )
}
