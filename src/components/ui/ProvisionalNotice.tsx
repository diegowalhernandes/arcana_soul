import type { ReactNode } from 'react'

export function ProvisionalNotice({ title, children }: { title: string; children: ReactNode }) {
  return (
    <aside className="border-l-2 border-gold bg-parchment px-5 py-4" aria-label={title}>
      <p className="text-xs font-medium tracking-[0.18em] text-plum uppercase">{title}</p>
      <div className="mt-2 text-sm leading-relaxed text-ink-soft">{children}</div>
    </aside>
  )
}
