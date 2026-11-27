import { BookingWizard } from '../components/booking/BookingWizard.tsx'
import { Container } from '../components/ui/Container.tsx'
import { PageHeader } from '../components/ui/PageHeader.tsx'
import { ErrorBlock, LoadingBlock } from '../components/ui/StateMessage.tsx'
import { useServiceList } from '../hooks/useCatalog.ts'
import { usePageMeta } from '../hooks/usePageMeta.ts'
import { useI18n } from '../i18n/useI18n.ts'

export function BookingPage() {
  const { messages } = useI18n()
  const catalog = useServiceList()
  usePageMeta(messages.meta.bookingTitle, messages.meta.bookingDescription, 'noindex,follow')

  return (
    <>
      <PageHeader eyebrow={messages.booking.eyebrow} title={messages.booking.title} lede={messages.booking.lede} />
      <Container className="py-12 sm:py-16">
        {catalog.status === 'loading' || catalog.status === 'idle' ? <LoadingBlock label={messages.states.loading} /> : null}
        {catalog.status === 'error' ? (
          <ErrorBlock
            title={messages.states.errorTitle}
            body={messages.states.errorBody}
            retryLabel={messages.states.retry}
            onRetry={catalog.reload}
          />
        ) : null}
        {catalog.status === 'success' ? <BookingWizard services={catalog.data} /> : null}
      </Container>
    </>
  )
}
