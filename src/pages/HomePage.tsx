import { siteConfig } from '../config/site.ts'
import { usePageMeta } from '../hooks/usePageMeta.ts'
import { useI18n } from '../i18n/useI18n.ts'
import { ClosingCta } from '../components/home/ClosingCta.tsx'
import { FaqList } from '../components/home/FaqList.tsx'
import { FeaturedServices } from '../components/home/FeaturedServices.tsx'
import { Hero } from '../components/home/Hero.tsx'
import { HowItWorks } from '../components/home/HowItWorks.tsx'
import { Practice } from '../components/home/Practice.tsx'
import { Testimonials } from '../components/home/Testimonials.tsx'
import { JsonLd } from '../components/seo/JsonLd.tsx'

export function HomePage() {
  const { messages } = useI18n()
  usePageMeta(messages.meta.homeTitle, messages.meta.homeDescription)

  const json = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: siteConfig.name,
    description: messages.meta.homeDescription,
    ...(siteConfig.siteUrl ? { url: siteConfig.siteUrl } : {}),
    ...(siteConfig.email ? { email: siteConfig.email } : {}),
  })

  return (
    <>
      <JsonLd json={json} />
      <Hero />
      <Practice />
      <FeaturedServices />
      <HowItWorks />
      <Testimonials />
      <FaqList />
      <ClosingCta />
    </>
  )
}
