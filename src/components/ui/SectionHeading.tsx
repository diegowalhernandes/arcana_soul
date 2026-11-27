import { cn } from '../../lib/cn.ts'

type Props = {
  eyebrow: string
  title: string
  lede?: string
  tone?: 'light' | 'dark'
  id?: string
  align?: 'left' | 'center'
}

export function SectionHeading({ eyebrow, title, lede, tone = 'light', id, align = 'left' }: Props) {
  const dark = tone === 'dark'
  return (
    <div className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center')}>
      <span className={cn('mb-5 block h-px w-10', dark ? 'bg-gold-soft' : 'bg-gold', align === 'center' && 'mx-auto')} />
      <p className={cn('text-xs font-medium tracking-[0.22em] uppercase', dark ? 'text-gold-soft' : 'text-plum')}>
        {eyebrow}
      </p>
      <h2 id={id} className={cn('mt-4 text-4xl sm:text-5xl', dark ? 'text-ivory' : 'text-ink')}>
        {title}
      </h2>
      {lede ? (
        <p className={cn('mt-5 text-base leading-relaxed sm:text-lg', dark ? 'text-ivory/75' : 'text-ink-soft')}>{lede}</p>
      ) : null}
    </div>
  )
}
