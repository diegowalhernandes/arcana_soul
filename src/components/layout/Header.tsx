import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { Menu, X } from 'lucide-react'
import { cn } from '../../lib/cn.ts'
import { useI18n } from '../../i18n/useI18n.ts'
import { useLockBody } from '../../hooks/useLockBody.ts'
import { Mark } from '../visual/Mark.tsx'
import { Button } from '../ui/Button.tsx'
import { LanguageSwitcher } from './Switchers.tsx'

const LINKS = [
  { to: '/sobre', key: 'about' },
  { to: '/servicos', key: 'services' },
  { to: '/tarot', key: 'tarot' },
  { to: '/blog', key: 'blog' },
  { to: '/contato', key: 'contact' },
] as const

function isActive(pathname: string, to: string) {
  if (to === '/servicos') return pathname.startsWith('/servicos')
  if (to === '/blog') return pathname.startsWith('/blog')
  if (to === '/tarot') return pathname.startsWith('/tarot')
  return pathname === to
}

export function Header() {
  const { messages } = useI18n()
  const { pathname } = useLocation()
  const [openPath, setOpenPath] = useState<string | null>(null)
  if (openPath !== null && openPath !== pathname) setOpenPath(null)
  const open = openPath === pathname
  const [scrolled, setScrolled] = useState(() => window.scrollY > 12)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const solid = pathname !== '/' || scrolled || open
  const onTarot = pathname.startsWith('/tarot')
  const tone = solid ? 'dark' : 'light'

  useLockBody(open)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const panel = panelRef.current
    const getFocusable = () => {
      const panelItems = Array.from(panel?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? [])
      const toggle = buttonRef.current
      return toggle ? [toggle, ...panelItems] : panelItems
    }
    const initial = getFocusable().find((item) => item !== buttonRef.current)
    initial?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenPath(null)
        buttonRef.current?.focus()
        return
      }
      if (event.key !== 'Tab') return
      const items = getFocusable()
      const first = items[0]
      const last = items[items.length - 1]
      if (!first || !last) return
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors',
        solid ? 'border-b border-line bg-ivory/95 backdrop-blur' : 'bg-transparent',
      )}
    >
      <div className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link to="/" className={cn('flex items-center gap-2.5', solid ? 'text-ink' : 'text-ivory')}>
          <Mark className="h-7 w-7" />
          <span className="font-serif text-[1.65rem] leading-none tracking-tight">
            Arcana <span className={solid ? 'text-plum italic' : 'text-gold-soft italic'}>Soul</span>
          </span>
        </Link>

        <nav aria-label={messages.footer.explore} className="hidden items-center gap-6 lg:flex">
          {LINKS.map((link) => {
            const active = isActive(pathname, link.to)
            return (
              <Link
                key={link.to}
                to={link.to}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'text-sm tracking-wide',
                  solid
                    ? active
                      ? 'text-plum'
                      : 'text-ink hover:text-plum'
                    : active
                      ? 'text-gold-soft'
                      : 'text-ivory/80 hover:text-ivory',
                )}
              >
                {messages.nav[link.key]}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-1">
          <div className="hidden sm:block">
            <LanguageSwitcher tone={tone} />
          </div>
          {onTarot ? null : (
            <Button to="/agendamento" variant={solid ? 'primary' : 'inverse'} className="hidden lg:inline-flex">
              {messages.cta.book}
            </Button>
          )}
          <button
            ref={buttonRef}
            type="button"
            className={cn('inline-flex h-11 w-11 items-center justify-center lg:hidden', solid ? 'text-ink' : 'text-ivory')}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpenPath(open ? null : pathname)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            <span className="sr-only">{open ? messages.nav.closeMenu : messages.nav.openMenu}</span>
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="menu-mobile"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label={messages.nav.openMenu}
          className="fixed inset-x-0 bottom-0 top-20 z-40 overflow-y-auto bg-ivory px-6 py-8 lg:hidden"
        >
          <nav className="flex flex-col gap-2">
            {LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                aria-current={isActive(pathname, link.to) ? 'page' : undefined}
                className="border-b border-line py-3 font-serif text-4xl text-ink"
              >
                {messages.nav[link.key]}
              </Link>
            ))}
            {onTarot ? null : (
              <Link to="/agendamento" className="border-b border-line py-3 font-serif text-4xl text-plum">
                {messages.nav.booking}
              </Link>
            )}
          </nav>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <LanguageSwitcher tone="dark" />
          </div>
        </div>
      ) : null}
    </header>
  )
}
