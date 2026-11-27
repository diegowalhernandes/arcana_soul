import type { ReactNode } from 'react'
import { cn } from '../../lib/cn.ts'

export const controlClass =
  'w-full min-h-12 border border-line bg-white px-4 text-base text-ink outline-none transition placeholder:text-ink-soft focus-visible:border-plum'

export function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string
  label: string
  hint?: string
  error?: string
  children: ReactNode
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-ink">
        {label}
      </label>
      {children}
      {hint ? (
        <p id={`${id}-hint`} className="mt-2 text-sm text-ink-soft">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} role="alert" className={cn('mt-2 text-sm text-danger')}>
          {error}
        </p>
      ) : null}
    </div>
  )
}
