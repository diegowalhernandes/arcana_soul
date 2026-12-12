import { Route, Routes } from 'react-router'
import { Layout } from '../components/layout/Layout.tsx'
import { AboutPage } from '../pages/AboutPage.tsx'
import { BlogArticlePage } from '../pages/BlogArticlePage.tsx'
import { BlogPage } from '../pages/BlogPage.tsx'
import { BookingPage } from '../pages/BookingPage.tsx'
import { ContactPage } from '../pages/ContactPage.tsx'
import { HomePage } from '../pages/HomePage.tsx'
import { NotFoundPage } from '../pages/NotFoundPage.tsx'
import { PolicyPage } from '../pages/PolicyPage.tsx'
import { ServiceDetailPage } from '../pages/ServiceDetailPage.tsx'
import { ServicesPage } from '../pages/ServicesPage.tsx'
import { TarotCardPage } from '../pages/TarotCardPage.tsx'
import { TarotGuidePage } from '../pages/TarotGuidePage.tsx'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="sobre" element={<AboutPage />} />
        <Route path="servicos" element={<ServicesPage />} />
        <Route path="servicos/:slug" element={<ServiceDetailPage />} />
        <Route path="tarot" element={<TarotGuidePage />} />
        <Route path="tarot/:cardId" element={<TarotCardPage />} />
        <Route path="agendamento" element={<BookingPage />} />
        <Route path="contato" element={<ContactPage />} />
        <Route path="blog" element={<BlogPage />} />
        <Route path="blog/:slug" element={<BlogArticlePage />} />
        <Route path="politicas/:slug" element={<PolicyPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
