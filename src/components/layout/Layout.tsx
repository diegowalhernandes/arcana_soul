import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { useI18n } from '../../i18n/useI18n.ts'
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
  const { messages } = useI18n()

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
      <Footer />
    </div>
  )
}
