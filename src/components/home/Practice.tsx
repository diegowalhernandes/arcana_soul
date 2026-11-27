import { Link } from 'react-router'
import { useI18n } from '../../i18n/useI18n.ts'
import { Container } from '../ui/Container.tsx'
import { Portrait } from '../visual/Portrait.tsx'

export function Practice() {
  const { messages } = useI18n()

  return (
    <section className="py-20 sm:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <Portrait />
        <div>
          <p className="text-xs font-medium tracking-[0.22em] text-plum uppercase">{messages.practice.eyebrow}</p>
          <h2 className="mt-4 text-4xl text-ink sm:text-5xl">{messages.practice.title}</h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-soft sm:text-lg">
            {messages.practice.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <Link to="/sobre" className="mt-8 inline-flex text-sm tracking-wide text-plum underline decoration-gold/70 underline-offset-4">
            {messages.practice.link}
          </Link>
        </div>
      </Container>
    </section>
  )
}
