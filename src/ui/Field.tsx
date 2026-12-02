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

export function Field({ label, hint, error, optional, children, className, tone = 'light' }: FieldProps) {
  const id = useId()
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label
        htmlFor={id}
        className={cn('text-[12.5px] font-medium', tone === 'dark' ? 'text-white/80' : 'text-clay-800')}
      >
        {label}
        {optional ? (
          <span className={cn('ml-1.5 font-normal', tone === 'dark' ? 'text-white/50' : 'text-clay-600')}>
            optional
          </span>
        ) : null}
      </label>
      {children({ id, describedBy, invalid: Boolean(error) })}
      {hint && !error ? (
        <p id={hintId} className={cn('text-[11.5px]', tone === 'dark' ? 'text-white/60' : 'text-clay-600')}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p
          id={errorId}
          className={cn('text-[11.5px]', tone === 'dark' ? 'text-gold-300' : 'text-kumkum-500')}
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
  'disabled:opacity-50',
].join(' ')

export const Input = forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement> & { tone?: 'dark' | 'light'; invalid?: boolean }
>(function Input({ className, tone = 'light', invalid, ...rest }, ref) {
  return (
    <input
      ref={ref}
      aria-invalid={invalid || undefined}
      className={cn(
        inputBase,
        'h-11',
        tone === 'dark'
          ? 'border-white/20 bg-white/5 text-white placeholder:text-white/40 focus:border-gold-300'
          : 'border-hairline-light bg-white text-clay-800 placeholder:text-clay-600/60 focus:border-kumkum-500/60',
        invalid && 'border-kumkum-500/70',
        className,
      )}
      {...rest}
    />
  )
})

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement> & { tone?: 'dark' | 'light'; invalid?: boolean }
>(function Textarea({ className, tone = 'light', invalid, ...rest }, ref) {
  return (
    <textarea
      ref={ref}
      aria-invalid={invalid || undefined}
      className={cn(
        inputBase,
        'min-h-24 resize-y py-2.5 leading-relaxed',
        tone === 'dark'
          ? 'border-white/20 bg-white/5 text-white placeholder:text-white/40 focus:border-gold-300'
          : 'border-hairline-light bg-white text-clay-800 placeholder:text-clay-600/60 focus:border-kumkum-500/60',
        invalid && 'border-kumkum-500/70',
        className,
      )}
      {...rest}
    />
  )
})

export const Select = forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement> & { tone?: 'dark' | 'light' }
>(function Select({ className, tone = 'light', children, ...rest }, ref) {
  return (
    <select
      ref={ref}
      className={cn(
        inputBase,
        'h-11 cursor-pointer appearance-none pr-9',
        tone === 'dark'
          ? 'border-white/20 bg-white/5 text-white focus:border-gold-300'
          : 'border-hairline-light bg-white text-clay-800 focus:border-kumkum-500/60',
        className,
      )}
      {...rest}
    >
      {children}
    </select>
  )
})
