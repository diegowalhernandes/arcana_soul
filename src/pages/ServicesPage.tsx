import { useState } from 'react'
import { useServiceList } from '../hooks/useCatalog.ts'
import { usePageMeta } from '../hooks/usePageMeta.ts'
import { useI18n } from '../i18n/useI18n.ts'
import { cn } from '../lib/cn.ts'
import type { ServiceCategory } from '../types/catalog.ts'
import { ServiceCard } from '../components/services/ServiceCard.tsx'
import { Container } from '../components/ui/Container.tsx'
import { PageHeader } from '../components/ui/PageHeader.tsx'
import { ProvisionalNotice } from '../components/ui/ProvisionalNotice.tsx'
import { EmptyBlock, ErrorBlock, LoadingBlock } from '../components/ui/StateMessage.tsx'

const FILTERS = ['all', 'tarot', 'lenormand', 'cartomancy', 'complementary'] as const

export function ServicesPage() {
  const { messages } = useI18n()
  const catalog = useServiceList()
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('all')
  usePageMeta(messages.meta.servicesTitle, messages.meta.servicesDescription)

  const services =
    catalog.status === 'success'
      ? catalog.data.filter((service) => filter === 'all' || service.category === (filter as ServiceCategory))
      : []

  return (
    <>
      <PageHeader eyebrow={messages.services.eyebrow} title={messages.services.title} lede={messages.services.lede} />
      <Container className="space-y-8 py-12 sm:py-16">
        <ProvisionalNotice title={messages.flags.provisional}>{messages.services.notice}</ProvisionalNotice>
        <div role="group" aria-label={messages.services.eyebrow} className="flex gap-2 overflow-x-auto pb-1">
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
              className={cn(
                'min-h-11 shrink-0 border px-4 text-sm',
                filter === item ? 'border-plum bg-plum text-ivory' : 'border-line bg-white text-ink',
              )}
            >
              {messages.services.filters[item]}
            </button>
          ))}
        </div>
        {catalog.status === 'loading' || catalog.status === 'idle' ? <LoadingBlock label={messages.states.loading} /> : null}
        {catalog.status === 'error' ? (
          <ErrorBlock
            title={messages.states.errorTitle}
            body={messages.states.errorBody}
            retryLabel={messages.states.retry}
            onRetry={catalog.reload}
          />
        ) : null}
        {catalog.status === 'success' && services.length === 0 ? <EmptyBlock title={messages.services.empty} /> : null}
        {catalog.status === 'success' && services.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        ) : null}
        <p className="text-sm text-ink-soft">{messages.currency.independent}</p>
      </Container>
    </>
  )
}
