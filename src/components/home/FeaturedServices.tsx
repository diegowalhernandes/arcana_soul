import { Link } from 'react-router'
import { useServiceList } from '../../hooks/useCatalog.ts'
import { useI18n } from '../../i18n/useI18n.ts'
import { Container } from '../ui/Container.tsx'
import { SectionHeading } from '../ui/SectionHeading.tsx'
import { ErrorBlock, LoadingBlock } from '../ui/StateMessage.tsx'
import { ServiceCard } from '../services/ServiceCard.tsx'

export function FeaturedServices() {
  const { messages } = useI18n()
  const catalog = useServiceList()
  const services =
    catalog.status === 'success'
      ? catalog.data.filter((service) => service.featured).slice(0, 3)
      : []
  const visible = services.length > 0 ? services : catalog.data?.slice(0, 3) ?? []

  return (
    <section className="bg-parchment/70 py-20 sm:py-28" aria-labelledby="leituras">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="leituras"
            eyebrow={messages.featured.eyebrow}
            title={messages.featured.title}
            lede={messages.featured.lede}
          />
          <Link to="/servicos" className="text-sm tracking-wide text-plum underline decoration-gold/70 underline-offset-4">
            {messages.cta.allServices}
          </Link>
        </div>
        <div className="mt-12">
          {catalog.status === 'loading' || catalog.status === 'idle' ? <LoadingBlock label={messages.states.loading} /> : null}
          {catalog.status === 'error' ? (
            <ErrorBlock
              title={messages.states.errorTitle}
              body={messages.states.errorBody}
              retryLabel={messages.states.retry}
              onRetry={catalog.reload}
            />
          ) : null}
          {catalog.status === 'success' ? (
            <div className="grid gap-4 md:grid-cols-3">
              {visible.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  )
}
