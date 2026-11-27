import { siteConfig } from '../../config/site.ts'
import { useI18n } from '../../i18n/useI18n.ts'
import { Constellation } from './Constellation.tsx'

export function Portrait() {
  const { messages } = useI18n()

  if (siteConfig.portraitUrl) {
    return (
      <figure className="overflow-hidden border border-line bg-night">
        <img
          src={siteConfig.portraitUrl}
          alt={messages.practice.portraitCaption}
          className="aspect-[4/5] w-full object-cover"
        />
      </figure>
    )
  }

  return (
    <figure className="relative flex aspect-[4/5] items-end overflow-hidden border border-white/10 bg-night text-ivory">
      <Constellation className="absolute -top-6 -left-10 h-[120%] w-[140%] text-gold-soft/40" />
      <figcaption className="relative z-10 p-6 sm:p-8">
        <p className="font-serif text-6xl text-gold-soft">AS</p>
        <p className="mt-4 text-xs font-medium tracking-[0.18em] text-gold-soft uppercase">
          {messages.practice.portraitPending}
        </p>
        <p className="mt-3 max-w-xs text-sm leading-relaxed text-ivory/75">{messages.practice.portraitCaption}</p>
      </figcaption>
    </figure>
  )
}
