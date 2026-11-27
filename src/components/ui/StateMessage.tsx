import type { ReactNode } from 'react'
import { Button } from './Button.tsx'

export function LoadingBlock({ label }: { label: string }) {
  return (
    <div role="status" className="space-y-4" aria-live="polite">
      <p className="text-sm text-ink-soft">{label}</p>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="h-64 animate-pulse border border-line bg-parchment" />
        <div className="h-64 animate-pulse border border-line bg-parchment" />
        <div className="hidden h-64 animate-pulse border border-line bg-parchment md:block" />
      </div>
    </div>
  )
}

export function ErrorBlock({
  title,
  body,
  retryLabel,
  onRetry,
}: {
  title: string
  body: string
  retryLabel: string
  onRetry: () => void
}) {
  return (
    <div role="alert" className="border border-line bg-parchment px-6 py-8">
      <h2 className="text-3xl text-ink">{title}</h2>
      <p className="mt-3 max-w-xl text-ink-soft">{body}</p>
      <Button className="mt-6" onClick={onRetry}>
        {retryLabel}
      </Button>
    </div>
  )
}

export function EmptyBlock({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="border border-dashed border-line px-6 py-10">
      <h2 className="text-3xl text-ink">{title}</h2>
      {children ? <div className="mt-3 text-ink-soft">{children}</div> : null}
    </div>
  )
}
