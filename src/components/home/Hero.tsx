import { useI18n } from '../../i18n/useI18n.ts'
import { Button } from '../ui/Button.tsx'
import { Container } from '../ui/Container.tsx'
import { Constellation } from '../visual/Constellation.tsx'
import { Mark } from '../visual/Mark.tsx'

export function Hero() {
  const { messages } = useI18n()

  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-hero text-ivory">
      <Constellation className="pointer-events-none absolute -top-10 right-0 hidden h-[78%] w-[58%] text-gold-soft/35 lg:block" />
      <Mark className="pointer-events-none absolute top-32 right-16 hidden h-40 w-40 text-gold-soft/40 lg:block" />
      <Container className="relative z-10 pt-32 pb-28 lg:pb-24">
        <p className="text-xs font-medium tracking-[0.24em] text-gold-soft uppercase">{messages.hero.eyebrow}</p>
        <h1 className="mt-5 max-w-4xl text-[3.1rem] leading-[0.96] text-ivory sm:text-7xl lg:text-[5.4rem]">
          {messages.hero.title}
          <span className="mt-1 block text-gold-soft italic">{messages.hero.emphasis}</span>
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/80 sm:text-lg">{messages.hero.lede}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button to="/agendamento" variant="inverse">
            {messages.cta.book}
          </Button>
          <Button to="/servicos" variant="secondary" className="text-ivory">
            {messages.cta.viewServices}
          </Button>
        </div>
        <p className="mt-6 max-w-xl text-sm leading-relaxed text-ivory/60">{messages.hero.note}</p>
        <ul className="mt-10 flex flex-col gap-3 border-t border-white/15 pt-6 text-sm text-ivory/75 sm:flex-row sm:flex-wrap sm:gap-x-6">
          {messages.hero.facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
