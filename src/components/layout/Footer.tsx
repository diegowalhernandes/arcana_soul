import { Link, useLocation } from 'react-router'
import { policies } from '../../data/policies.ts'
import { lookup } from '../../content/lookup.ts'
import { useI18n } from '../../i18n/useI18n.ts'
import { Mark } from '../visual/Mark.tsx'

const EXPLORE = [
  { to: '/sobre', key: 'about' },
  { to: '/servicos', key: 'services' },
  { to: '/tarot', key: 'tarot' },
  { to: '/agendamento', key: 'booking' },
  { to: '/blog', key: 'blog' },
  { to: '/contato', key: 'contact' },
] as const

export function Footer({ reserveSpace }: { reserveSpace: boolean }) {
  const { messages } = useI18n()
  const { pathname } = useLocation()
  const explore = pathname.startsWith('/tarot') ? EXPLORE.filter((item) => item.key !== 'booking') : EXPLORE

  return (
    <footer className={cnPadding(reserveSpace)}>
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="flex items-center gap-2 text-ivory">
            <Mark className="h-6 w-6" />
            <span className="font-serif text-3xl">
              Arcana <span className="text-gold-soft italic">Soul</span>
            </span>
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/70">{messages.footer.tagline}</p>
        </div>
        <div>
          <p className="text-xs font-medium tracking-[0.18em] text-gold-soft uppercase">{messages.footer.explore}</p>
          <ul className="mt-4 space-y-2">
            {explore.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-sm text-ivory/80 hover:text-ivory">
                  {messages.nav[item.key]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-medium tracking-[0.18em] text-gold-soft uppercase">{messages.footer.legal}</p>
          <ul className="mt-4 space-y-2">
            {policies.map((policy) => {
              const copy = lookup(messages.policies.entries, policy.slug)
              return (
                <li key={policy.slug}>
                  <Link to={`/politicas/${policy.slug}`} className="text-sm text-ivory/80 hover:text-ivory">
                    {copy?.title ?? policy.slug}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-6 text-xs leading-relaxed text-ivory/55 sm:px-8">
          <p>{messages.footer.rights}</p>
          <p>{messages.footer.provisional}</p>
        </div>
      </div>
    </footer>
  )
}

function cnPadding(reserveSpace: boolean) {
  return reserveSpace
    ? 'bg-night text-ivory pb-24 lg:pb-0'
    : 'bg-night text-ivory'
}
