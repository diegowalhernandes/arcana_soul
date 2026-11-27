import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '../../lib/cn.ts'
import { useI18n } from '../../i18n/useI18n.ts'
import { Container } from '../ui/Container.tsx'
import { SectionHeading } from '../ui/SectionHeading.tsx'

export function FaqList() {
  const { messages } = useI18n()
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="py-20 sm:py-28" aria-labelledby="faq-title">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionHeading id="faq-title" eyebrow={messages.faq.eyebrow} title={messages.faq.title} />
        <div>
          {messages.faq.items.map((item, index) => {
            const expanded = open === index
            const panelId = `faq-panel-${index}`
            const buttonId = `faq-button-${index}`
            return (
              <div key={item.question} className="border-b border-line">
                <h3 className="text-xl">
                  <button
                    id={buttonId}
                    type="button"
                    className="flex w-full items-center justify-between gap-4 py-5 text-left font-serif text-2xl leading-snug text-ink"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() => setOpen(expanded ? null : index)}
                  >
                    {item.question}
                    <ChevronDown aria-hidden="true" className={cn('shrink-0 transition', expanded && 'rotate-180')} />
                  </button>
                </h3>
                <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!expanded} className="pb-5">
                  <p className="max-w-2xl leading-relaxed text-ink-soft">{item.answer}</p>
                </div>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
