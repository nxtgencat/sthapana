import { cva, type VariantProps } from 'class-variance-authority'
import { forwardRef } from 'react'
import { cn } from '@/lib/cn'

const button = cva(
  [
    'relative inline-flex items-center justify-center gap-2 whitespace-nowrap select-none',
    'font-sans font-medium tracking-[0.01em]',
    'transition-[transform,background-color,color,border-color,box-shadow,opacity] duration-200',
    'ease-[cubic-bezier(0.2,0,0,1)]',
    'active:scale-[0.96] disabled:pointer-events-none disabled:opacity-45',
    'focus-visible:outline-2 focus-visible:outline-offset-2',
  ].join(' '),
  {
    variants: {
      variant: {
        primary:
          'bg-saffron-500 text-ink-950 hover:bg-ember-400 focus-visible:outline-gold-300 shadow-[0_10px_30px_-14px_rgb(232_135_30/0.7)]',
        dark: 'bg-ink-900 text-bone hover:bg-ink-700 focus-visible:outline-gold-300',
        outline:
          'border border-hairline-dark bg-transparent text-bone hover:border-gold-500/50 hover:bg-ink-800 focus-visible:outline-gold-300',
        ghost: 'bg-transparent text-bone-muted hover:bg-ink-800 hover:text-bone focus-visible:outline-gold-300',
        light:
          'bg-ink-900 text-bone hover:bg-ink-700 focus-visible:outline-ink-900 focus-visible:outline-offset-2 on-sandal',
        'light-outline':
          'border border-hairline-light bg-transparent text-clay-800 hover:bg-sandal-100 focus-visible:outline-ink-900',
        danger: 'bg-kumkum-500 text-bone hover:bg-kumkum-700 focus-visible:outline-gold-300',
        link: 'bg-transparent text-bone underline decoration-gold-500/40 underline-offset-4 hover:decoration-gold-300 px-0',
      },
      size: {
        sm: 'h-9 rounded-[8px] px-3.5 text-[13px]',
        md: 'h-11 rounded-[10px] px-5 text-[14px]',
        lg: 'h-13 rounded-[10px] px-7 text-[15px]',
        icon: 'h-11 w-11 rounded-full',
        'icon-sm': 'h-9 w-9 rounded-full',
      },
      block: { true: 'w-full', false: '' },
    },
    defaultVariants: { variant: 'primary', size: 'md', block: false },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof button> {
  asChild?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant, size, block, ...rest },
  ref,
) {
  return <button ref={ref} className={cn(button({ variant, size, block }), className)} {...rest} />
})

export { button }
