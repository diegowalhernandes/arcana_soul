import { useState } from 'react'
import { siteConfig, whatsappHref } from '../../config/site.ts'
import { useI18n } from '../../i18n/useI18n.ts'

type ChannelId = 'email' | 'whatsapp' | 'instagram'

export function Channels() {
  const { messages } = useI18n()
  const copy = messages.contact
  const [open, setOpen] = useState<ChannelId | null>(null)
  const whatsapp = whatsappHref(copy.whatsappPrefill)

  const rows: { id: ChannelId; label: string; value: string; href: string }[] = [
    {
      id: 'email',
      label: copy.emailLabel,
      value: siteConfig.email || copy.unavailable,
      href: siteConfig.email ? `mailto:${siteConfig.email}` : '',
    },
    {
      id: 'whatsapp',
      label: copy.whatsappLabel,
      value: siteConfig.whatsappE164 ? `+${siteConfig.whatsappE164}` : copy.unavailable,
      href: whatsapp,
    },
    {
      id: 'instagram',
      label: copy.instagramLabel,
      value: siteConfig.instagramUrl ? siteConfig.instagramUrl.replace(/^https?:\/\//, '') : copy.unavailable,
      href: siteConfig.instagramUrl,
    },
  ]

  return (
    <div>
      <h2 className="text-3xl text-ink">{copy.channelsTitle}</h2>
      <ul className="mt-6 divide-y divide-line border-y border-line">
        {rows.map((row) => {
          const detailsOpen = open === row.id
          return (
            <li key={row.id} className="py-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium tracking-[0.16em] text-plum uppercase">{row.label}</p>
                  <p className="mt-1 text-sm break-all text-ink">{row.value}</p>
                </div>
                {row.href ? (
                  <a
                    href={row.href}
                    target={row.id === 'email' ? undefined : '_blank'}
                    rel={row.id === 'email' ? undefined : 'noreferrer noopener'}
                    className="shrink-0 text-sm text-plum underline decoration-gold/70 underline-offset-4"
                  >
                    {messages.cta.open}
                  </a>
                ) : (
                  <button
                    type="button"
                    aria-expanded={detailsOpen}
                    onClick={() => setOpen(detailsOpen ? null : row.id)}
                    className="shrink-0 text-sm text-plum underline decoration-gold/70 underline-offset-4"
                  >
                    {messages.cta.details}
                  </button>
                )}
              </div>
              {detailsOpen ? <p className="mt-3 text-sm leading-relaxed text-ink-soft">{copy.unavailableDetail}</p> : null}
            </li>
          )
        })}
      </ul>
      <p className="mt-6 text-sm leading-relaxed text-ink-soft">{copy.locationNote}</p>
    </div>
  )
}
