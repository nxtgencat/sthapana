import { Accordion as AccordionPrimitive } from 'radix-ui'
import { Plus } from 'lucide-react'
import { cn } from '@/lib/cn'

export const Accordion = AccordionPrimitive.Root

export function AccordionItem({
  value,
  trigger,
  children,
  tone = 'dark',
}: {
  value: string
  trigger: React.ReactNode
  children: React.ReactNode
  tone?: 'dark' | 'light'
}) {
  return (
    <AccordionPrimitive.Item
      value={value}
      className={cn('group border-b', tone === 'dark' ? 'border-hairline-dark' : 'border-hairline-light')}
    >
      <AccordionPrimitive.Header>
        <AccordionPrimitive.Trigger
          className={cn(
            'flex w-full items-center justify-between gap-6 py-5 text-left text-[15px] font-medium transition-colors',
            tone === 'dark' ? 'text-bone hover:text-gold-300' : 'text-clay-800 hover:text-gold-700',
          )}
        >
          <span>{trigger}</span>
          <Plus
            size={16}
            strokeWidth={1.5}
            className="shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)] group-data-[state=open]:rotate-45"
            aria-hidden="true"
          />
        </AccordionPrimitive.Trigger>
      </AccordionPrimitive.Header>
      <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-none">
        <div
          className={cn(
            'pb-6 pr-10 text-[14px] leading-relaxed',
            tone === 'dark' ? 'text-bone-muted' : 'text-clay-600',
          )}
        >
          {children}
        </div>
      </AccordionPrimitive.Content>
    </AccordionPrimitive.Item>
  )
}
