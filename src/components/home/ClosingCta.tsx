import { useI18n } from '../../i18n/useI18n.ts'
import { Button } from '../ui/Button.tsx'
import { Container } from '../ui/Container.tsx'

export function ClosingCta() {
  const { messages } = useI18n()

  return (
    <section className="bg-plum-deep py-20 text-ivory sm:py-24">
      <Container className="max-w-3xl">
        <h2 className="text-4xl text-ivory sm:text-6xl">{messages.closing.title}</h2>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-ivory/75 sm:text-lg">{messages.closing.lede}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button to="/tarot" variant="inverse">
            {messages.nav.tarot}
          </Button>
          <Button to="/servicos/mapa-astral" variant="secondary" className="text-ivory">
            {messages.nav.chart}
          </Button>
        </div>
      </Container>
    </section>
  )
}
