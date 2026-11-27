import { Channels } from '../components/contact/Channels.tsx'
import { ContactForm } from '../components/contact/ContactForm.tsx'
import { Container } from '../components/ui/Container.tsx'
import { PageHeader } from '../components/ui/PageHeader.tsx'
import { ProvisionalNotice } from '../components/ui/ProvisionalNotice.tsx'
import { usePageMeta } from '../hooks/usePageMeta.ts'
import { useI18n } from '../i18n/useI18n.ts'

export function ContactPage() {
  const { messages } = useI18n()
  usePageMeta(messages.meta.contactTitle, messages.meta.contactDescription)

  return (
    <>
      <PageHeader eyebrow={messages.contact.eyebrow} title={messages.contact.title} lede={messages.contact.lede} />
      <Container className="grid gap-12 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:py-16">
        <div className="space-y-6">
          <ProvisionalNotice title={messages.flags.simulated}>{messages.contact.notice}</ProvisionalNotice>
          <ContactForm />
        </div>
        <Channels />
      </Container>
    </>
  )
}
