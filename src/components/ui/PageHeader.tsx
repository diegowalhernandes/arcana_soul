import type { ReactNode } from 'react'
import { Container } from './Container.tsx'

export function PageHeader({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow: string
  title: string
  lede?: string
  children?: ReactNode
}) {
  return (
    <header className="border-b border-line pt-28 pb-12 sm:pt-36 sm:pb-16">
      <Container>
        {children ? <div className="mb-8">{children}</div> : null}
        <p className="text-xs font-medium tracking-[0.22em] text-plum uppercase">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-5xl text-ink sm:text-6xl">{title}</h1>
        {lede ? <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">{lede}</p> : null}
      </Container>
    </header>
  )
}
