import { Link } from 'react-router'
import { lookup } from '../../content/lookup.ts'
import { useI18n } from '../../i18n/useI18n.ts'
import { formatMoney, priceFor } from '../../lib/money.ts'
import { useCurrency } from '../../preferences/useCurrency.ts'
import type { Service } from '../../types/catalog.ts'

export function ServiceCard({ service }: { service: Service }) {
  const { locale, messages } = useI18n()
  const { currency } = useCurrency()
  const copy = lookup(messages.services.items, service.id)
  const amount = priceFor(service, currency)
  const modalities = service.modalities.map((item) => messages.modalities[item]).join(' · ')

  return (
    <Link
      to={`/servicos/${service.slug}`}
      className="group flex h-full flex-col border border-line bg-ivory p-6 transition hover:border-gold sm:p-8"
    >
      <p className="text-xs font-medium tracking-[0.18em] text-plum uppercase">
        {messages.services.categories[service.category]}
      </p>
      <h3 className="mt-4 text-4xl text-ink">{copy?.title ?? service.slug}</h3>
      <p className="mt-4 flex-1 leading-relaxed text-ink-soft">{copy?.summary ?? messages.services.missingCopy}</p>
      <p className="mt-6 text-sm text-ink-soft">
        {service.durationMinutes} min · {modalities}
      </p>
      <div className="mt-5 flex items-end justify-between gap-4 border-t border-line pt-5">
        <div>
          {amount === null ? (
            <p className="text-sm text-ink-soft">{messages.currency.missing}</p>
          ) : (
            <p className="font-serif text-3xl leading-none text-ink">{formatMoney(amount, currency, locale)}</p>
          )}
          <p className="mt-2 text-[11px] tracking-[0.14em] text-plum uppercase">{messages.currency.illustrative}</p>
        </div>
        <span className="text-sm text-plum group-hover:underline">{messages.cta.details}</span>
      </div>
    </Link>
  )
}
