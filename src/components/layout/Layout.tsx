import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { useI18n } from '../../i18n/useI18n.ts'
import { Button } from '../ui/Button.tsx'
import { Footer } from './Footer.tsx'
import { Header } from './Header.tsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export function Layout() {
  const { pathname } = useLocation()
  const { messages } = useI18n()
  const reserveSpace = pathname !== '/agendamento' && pathname !== '/contato' && !pathname.startsWith('/tarot')

  return (
    <div className="flex min-h-svh flex-col">
      <ScrollToTop />
      <a href="#conteudo" className="skip-link">
        {messages.nav.skip}
      </a>
      <Header />
      <main id="conteudo" tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>
      <Footer reserveSpace={reserveSpace} />
      {reserveSpace ? (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-ivory/95 p-3 backdrop-blur lg:hidden">
          <Button to="/agendamento" className="w-full">
            {messages.cta.book}
          </Button>
        </div>
      ) : null}
    </div>
  )
}
