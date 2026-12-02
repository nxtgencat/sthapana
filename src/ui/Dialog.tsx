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
  tone = 'light',
  hideClose,
}: {
  children: React.ReactNode
  className?: string
  tone?: 'dark' | 'light'
  hideClose?: boolean
}) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-clay-800/40" />
      <DialogPrimitive.Content
        className={cn(
          'fixed left-1/2 top-1/2 z-50 w-[calc(100vw-32px)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-[14px] p-6 shadow-deep',
          tone === 'dark'
            ? 'border border-white/15 bg-clay-800 text-white'
            : 'border border-hairline-light bg-white text-clay-800',
          className,
        )}
      >
        {children}
        {hideClose ? null : (
          <DialogPrimitive.Close
            className={cn(
              'absolute right-4 top-4 grid size-9 place-items-center rounded-full transition-colors',
              tone === 'dark' ? 'text-white/70 hover:bg-white/10' : 'text-clay-600 hover:bg-sandal-100',
            )}
            aria-label="Close"
          >
            <X size={16} strokeWidth={1.8} />
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  )
}
