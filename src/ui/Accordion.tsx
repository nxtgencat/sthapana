import { Accordion as AccordionPrimitive } from 'radix-ui'
import { Plus } from 'lucide-react'
import { cn } from '@/lib/cn'

export const Accordion = AccordionPrimitive.Root

export function AccordionItem({
  value,
  trigger,
  children,
  tone = 'light',
}: {
  value: string
  trigger: React.ReactNode
  children: React.ReactNode
  tone?: 'dark' | 'light'
}) {
  return (
    <AccordionPrimitive.Item
      value={value}
      className={cn('group border-b', tone === 'dark' ? 'border-white/15' : 'border-hairline-light')}
    >
      <AccordionPrimitive.Header>
        <AccordionPrimitive.Trigger
          className={cn(
            'flex w-full items-center justify-between gap-6 py-4 text-left text-[14px] font-medium transition-colors',
            tone === 'dark' ? 'text-white hover:text-gold-300' : 'text-clay-800 hover:text-kumkum-500',
          )}
        >
          <span>{trigger}</span>
          <Plus
            size={16}
            strokeWidth={1.8}
            className="shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)] group-data-[state=open]:rotate-45"
            aria-hidden="true"
          />
        </AccordionPrimitive.Trigger>
      </AccordionPrimitive.Header>
      <AccordionPrimitive.Content className="overflow-hidden">
        <div
          className={cn(
            'pb-5 pr-8 text-[13.5px] leading-relaxed',
            tone === 'dark' ? 'text-white/75' : 'text-clay-600',
          )}
        >
          {children}
        </div>
      </AccordionPrimitive.Content>
    </AccordionPrimitive.Item>
  )
}
