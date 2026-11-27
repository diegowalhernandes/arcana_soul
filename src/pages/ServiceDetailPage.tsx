import { Link, useParams } from 'react-router'
import { lookup } from '../content/lookup.ts'
import { useService } from '../hooks/useCatalog.ts'
import { usePageMeta } from '../hooks/usePageMeta.ts'
import { useI18n } from '../i18n/useI18n.ts'
import { formatMoney, priceFor } from '../lib/money.ts'
import { fill } from '../lib/text.ts'
import { useCurrency } from '../preferences/useCurrency.ts'
import { Breadcrumb } from '../components/ui/Breadcrumb.tsx'
import { Button } from '../components/ui/Button.tsx'
import { Container } from '../components/ui/Container.tsx'
import { CurrencySwitcher } from '../components/layout/Switchers.tsx'
import { ErrorBlock, LoadingBlock } from '../components/ui/StateMessage.tsx'

export function ServiceDetailPage() {
  const { slug } = useParams()
  const { locale, messages } = useI18n()
  const { currency } = useCurrency()
  const result = useService(slug)
  const service = result.status === 'success' ? result.data : null
  const copy = service ? lookup(messages.services.items, service.id) : undefined

  usePageMeta(
    copy ? fill(messages.meta.serviceTitle, { service: copy.title }) : messages.meta.servicesTitle,
    copy ? fill(messages.meta.serviceDescription, { summary: copy.summary }) : messages.meta.servicesDescription,
  )

  return (
    <Container className="pt-28 pb-20 sm:pt-36">
      <Breadcrumb
        items={[
          { label: messages.nav.home, to: '/' },
          { label: messages.nav.services, to: '/servicos' },
          { label: copy?.title ?? slug ?? messages.nav.services },
        ]}
      />

      {result.status === 'loading' || result.status === 'idle' ? (
        <div className="mt-10">
          <LoadingBlock label={messages.states.loading} />
        </div>
      ) : null}

      {result.status === 'error' ? (
        <div className="mt-10">
          <ErrorBlock
            title={messages.states.errorTitle}
            body={messages.states.errorBody}
            retryLabel={messages.states.retry}
            onRetry={result.reload}
          />
        </div>
      ) : null}

      {result.status === 'success' && !service ? (
        <div className="mt-12 max-w-xl">
          <h1 className="text-5xl text-ink">{messages.services.notFoundTitle}</h1>
          <p className="mt-4 text-ink-soft">{messages.services.notFoundBody}</p>
          <Button to="/servicos" className="mt-8">
            {messages.cta.viewServices}
          </Button>
        </div>
      ) : null}

      {service ? (
        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px]">
          <article>
            <p className="text-xs font-medium tracking-[0.18em] text-plum uppercase">
              {messages.services.categories[service.category]}
            </p>
            <h1 className="mt-3 text-5xl text-ink sm:text-6xl">{copy?.title ?? service.slug}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
              {copy?.summary ?? messages.services.missingCopy}
            </p>
            <div className="mt-8 space-y-4 text-base leading-relaxed text-ink-soft sm:text-lg">
              {(copy?.description ?? [messages.services.missingCopy]).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            {copy && copy.includes.length > 0 ? (
              <section className="mt-10">
                <h2 className="text-3xl text-ink">{messages.services.includesTitle}</h2>
                <ul className="mt-4 space-y-2 text-ink-soft">
                  {copy.includes.map((item) => (
                    <li key={item} className="border-t border-line py-3">
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
            {copy?.forWhom ? (
              <section className="mt-10">
                <h2 className="text-3xl text-ink">{messages.services.forWhomTitle}</h2>
                <p className="mt-4 leading-relaxed text-ink-soft">{copy.forWhom}</p>
              </section>
            ) : null}
          </article>
          <aside className="h-fit border border-line bg-parchment p-6 lg:sticky lg:top-28">
            <CurrencySwitcher tone="dark" />
            <p className="mt-4 text-xs tracking-[0.16em] text-plum uppercase">{messages.currency.illustrative}</p>
            {priceFor(service, currency) === null ? (
              <p className="mt-3 text-base leading-relaxed text-ink-soft">{messages.currency.missing}</p>
            ) : (
              <p className="mt-2 font-serif text-5xl text-ink">{formatMoney(priceFor(service, currency) ?? 0, currency, locale)}</p>
            )}
            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between gap-4 border-t border-line pt-3">
                <dt className="text-ink-soft">{messages.services.duration}</dt>
                <dd>{service.durationMinutes} min</dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-line pt-3">
                <dt className="text-ink-soft">{messages.booking.modalityLegend}</dt>
                <dd className="text-right">{service.modalities.map((item) => messages.modalities[item]).join(' · ')}</dd>
              </div>
            </dl>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">{messages.currency.independent}</p>
            <Button to={`/agendamento?servico=${service.slug}`} className="mt-6 w-full">
              {messages.services.bookThis}
            </Button>
            <Link to="/servicos" className="mt-4 block text-center text-sm text-plum">
              {messages.cta.allServices}
            </Link>
          </aside>
        </div>
      ) : null}
    </Container>
  )
}
