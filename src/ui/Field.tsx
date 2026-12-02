import { forwardRef, useId } from 'react'
import { cn } from '@/lib/cn'

export interface FieldProps {
  label: string
  hint?: string
  error?: string
  optional?: boolean
  children: (props: { id: string; describedBy: string | undefined; invalid: boolean }) => React.ReactNode
  className?: string
  tone?: 'dark' | 'light'
}

export function Field({ label, hint, error, optional, children, className, tone = 'dark' }: FieldProps) {
  const id = useId()
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label
        htmlFor={id}
        className={cn(
          'text-[13px] font-medium tracking-[0.01em]',
          tone === 'dark' ? 'text-bone-muted' : 'text-clay-600',
        )}
      >
        {label}
        {optional ? (
          <span className={cn('ml-1.5 font-normal', tone === 'dark' ? 'text-bone-muted/80' : 'text-clay-600')}>
            optional
          </span>
        ) : null}
      </label>
      {children({ id, describedBy, invalid: Boolean(error) })}
      {hint && !error ? (
        <p id={hintId} className={cn('text-[12px]', tone === 'dark' ? 'text-bone-muted' : 'text-clay-600')}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p
          id={errorId}
          className={cn('text-[12px]', tone === 'dark' ? 'text-kumkum-300' : 'text-kumkum-500')}
          role="alert"
        >
          {error}
        </p>
      ) : null}
    </div>
  )
}

export const inputBase = [
  'w-full rounded-[10px] border px-3.5 text-[16px] outline-none',
  'transition-[border-color,background-color,box-shadow] duration-150',
  'placeholder:text-bone-muted/75',
  'disabled:opacity-50',
].join(' ')

export const Input = forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement> & { tone?: 'dark' | 'light'; invalid?: boolean }>(
  function Input({ className, tone = 'dark', invalid, ...rest }, ref) {
    return (
      <input
        ref={ref}
        aria-invalid={invalid || undefined}
        className={cn(
          inputBase,
          'h-12',
          tone === 'dark'
            ? 'border-hairline-dark bg-ink-900 text-bone focus:border-gold-500/60 focus:bg-ink-800'
            : 'border-hairline-light bg-white text-clay-800 placeholder:text-clay-600 focus:border-clay-800/40',
          invalid && (tone === 'dark' ? 'border-kumkum-300/70' : 'border-kumkum-500/70'),
          className,
        )}
        {...rest}
      />
    )
  },
)

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement> & { tone?: 'dark' | 'light'; invalid?: boolean }
>(function Textarea({ className, tone = 'dark', invalid, ...rest }, ref) {
  return (
    <textarea
      ref={ref}
      aria-invalid={invalid || undefined}
      className={cn(
        inputBase,
        'min-h-24 resize-y py-3 leading-relaxed',
        tone === 'dark'
          ? 'border-hairline-dark bg-ink-900 text-bone focus:border-gold-500/60 focus:bg-ink-800'
          : 'border-hairline-light bg-white text-clay-800 placeholder:text-clay-600 focus:border-clay-800/40',
        invalid && (tone === 'dark' ? 'border-kumkum-300/70' : 'border-kumkum-500/70'),
        className,
      )}
      {...rest}
    />
  )
})

export const Select = forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement> & { tone?: 'dark' | 'light' }
>(function Select({ className, tone = 'dark', children, ...rest }, ref) {
  return (
    <select
      ref={ref}
      className={cn(
        inputBase,
        'h-12 appearance-none pr-10',
        tone === 'dark'
          ? 'border-hairline-dark bg-ink-900 text-bone focus:border-gold-500/60'
          : 'border-hairline-light bg-white text-clay-800 focus:border-clay-800/40',
        className,
      )}
      {...rest}
    >
      {children}
    </select>
  )
})
