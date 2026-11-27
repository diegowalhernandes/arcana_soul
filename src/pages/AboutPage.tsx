import { siteConfig } from '../config/site.ts'
import { usePageMeta } from '../hooks/usePageMeta.ts'
import { useI18n } from '../i18n/useI18n.ts'
import { fill } from '../lib/text.ts'
import { Container } from '../components/ui/Container.tsx'
import { Longform } from '../components/ui/Longform.tsx'
import { PageHeader } from '../components/ui/PageHeader.tsx'
import { ProvisionalNotice } from '../components/ui/ProvisionalNotice.tsx'
import { Portrait } from '../components/visual/Portrait.tsx'
import { Button } from '../components/ui/Button.tsx'

export function AboutPage() {
  const { messages } = useI18n()
  usePageMeta(messages.meta.aboutTitle, messages.meta.aboutDescription)
  const lede = siteConfig.professionalName
    ? fill(messages.about.namedLede, { name: siteConfig.professionalName })
    : messages.about.lede

  return (
    <>
      <PageHeader eyebrow={messages.about.eyebrow} title={messages.about.title} lede={lede} />
      <Container className="grid gap-12 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:py-20">
        <Portrait />
        <div className="space-y-10">
          <ProvisionalNotice title={messages.flags.provisional}>{messages.about.notice}</ProvisionalNotice>
          <Longform sections={messages.about.sections} />
          <Button to="/agendamento">{messages.cta.book}</Button>
        </div>
      </Container>
    </>
  )
}
