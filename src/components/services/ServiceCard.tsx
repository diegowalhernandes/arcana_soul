import { Link } from 'react-router'
import { lookup } from '../../content/lookup.ts'
import { useI18n } from '../../i18n/useI18n.ts'
import type { Service } from '../../types/catalog.ts'

export function ServiceCard({ service }: { service: Service }) {
  const { messages } = useI18n()
  const copy = lookup(messages.services.items, service.id)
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
      <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-5">
        <p className="text-sm text-ink-soft">
          {service.durationMinutes} min · {modalities}
        </p>
        <span className="text-sm text-plum group-hover:underline">{messages.cta.details}</span>
      </div>
    </Link>
  )
}
