import { useI18n } from '../../i18n/useI18n.ts'
import { Container } from '../ui/Container.tsx'
import { SectionHeading } from '../ui/SectionHeading.tsx'

export function HowItWorks() {
  const { messages } = useI18n()

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow={messages.how.eyebrow} title={messages.how.title} lede={messages.how.lede} />
        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {messages.how.steps.map((step, index) => (
            <li key={step.title} className="border-t border-line pt-6">
              <p className="font-serif text-4xl text-gold">{String(index + 1).padStart(2, '0')}</p>
              <h3 className="mt-4 text-3xl text-ink">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{step.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
