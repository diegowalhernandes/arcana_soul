import { useI18n } from '../../i18n/useI18n.ts'
import { Container } from '../ui/Container.tsx'
import { ProvisionalNotice } from '../ui/ProvisionalNotice.tsx'
import { SectionHeading } from '../ui/SectionHeading.tsx'

export function Testimonials() {
  const { messages } = useI18n()

  return (
    <section className="bg-night py-20 text-ivory sm:py-28">
      <Container>
        <SectionHeading eyebrow={messages.testimonials.eyebrow} title={messages.testimonials.title} tone="dark" />
        <div className="mt-8 max-w-3xl">
          <ProvisionalNotice title={messages.flags.provisional}>{messages.testimonials.notice}</ProvisionalNotice>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {messages.testimonials.items.map((item) => (
            <figure key={item.attribution} className="flex h-full flex-col border border-white/10 bg-night-soft p-6">
              <figcaption className="text-[11px] tracking-[0.16em] text-gold-soft uppercase">{messages.flags.simulated}</figcaption>
              <blockquote className="mt-5 flex-1 font-serif text-2xl leading-snug text-ivory">{item.quote}</blockquote>
              <p className="mt-6 text-sm text-ivory/60">{item.attribution}</p>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  )
}
