import { Link, useParams } from 'react-router'
import { TarotCardFace } from '../components/tarot/TarotCardFace.tsx'
import { Breadcrumb } from '../components/ui/Breadcrumb.tsx'
import { Button } from '../components/ui/Button.tsx'
import { Container } from '../components/ui/Container.tsx'
import { tarotCard, tarotCopy, tarotNeighbors, type TarotDossier } from '../data/tarot.ts'
import { usePageMeta } from '../hooks/usePageMeta.ts'
import { useI18n } from '../i18n/useI18n.ts'
import { fill } from '../lib/text.ts'

const ROMAN = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI']

export function TarotCardPage() {
  const { cardId } = useParams()
  const { locale, messages } = useI18n()
  const copy = messages.tarotGuide
  const card = tarotCard(cardId)
  const text = card ? tarotCopy(card, locale) : undefined
  const neighbors = card ? tarotNeighbors(card.id) : { previous: null, next: null }

  usePageMeta(
    text ? fill(messages.meta.tarotCardTitle, { card: text.name }) : messages.meta.tarotTitle,
    text ? fill(messages.meta.tarotCardDescription, { support: text.support }) : messages.meta.tarotDescription,
  )

  return (
    <Container className="pt-28 pb-20 sm:pt-36">
      <Breadcrumb
        items={[
          { label: messages.nav.home, to: '/' },
          { label: copy.nav, to: '/tarot' },
          { label: text?.name ?? cardId ?? copy.nav },
        ]}
      />

      {!card || !text ? (
        <div className="mt-12 max-w-xl">
          <h1 className="text-5xl text-ink">{copy.notFoundTitle}</h1>
          <p className="mt-4 text-ink-soft">{copy.notFoundBody}</p>
          <Button to="/tarot" className="mt-8">
            {copy.back}
          </Button>
        </div>
      ) : (
        <article className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,320px)_1fr] lg:items-start">
          <div className="mx-auto w-full max-w-sm lg:mx-0">
            <TarotCardFace card={card} locale={locale} />
          </div>
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-plum uppercase">
              {card.arcana === 'major' ? copy.majorLabel : copy.minorLabel}
              {card.suit ? ` · ${copy.suits[card.suit]}` : ''}
            </p>
            <h1 className="mt-3 text-5xl text-ink sm:text-6xl">{text.name}</h1>
            {text.dossier ? (
              <CardSheet
                number={card.arcana === 'major' ? (ROMAN[card.number] ?? String(card.number)) : String(card.number)}
                dossier={text.dossier}
              />
            ) : (
              <>
                <p className="mt-5 text-sm tracking-wide text-gold uppercase">{text.keywords.join(' · ')}</p>
                <h2 className="mt-8 text-3xl text-ink">{copy.supportLabel}</h2>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">{text.support}</p>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-soft">{copy.cardNote}</p>
              </>
            )}
            <Button to="/tarot" className="mt-8">
              {copy.back}
            </Button>
            <nav className="mt-10 grid gap-3 border-t border-line pt-6 sm:grid-cols-2" aria-label={copy.nav}>
              {neighbors.previous ? (
                <Link to={`/tarot/${neighbors.previous.id}`} className="text-sm text-plum">
                  {copy.previous}: {tarotCopy(neighbors.previous, locale).name}
                </Link>
              ) : (
                <span />
              )}
              {neighbors.next ? (
                <Link to={`/tarot/${neighbors.next.id}`} className="text-sm text-plum sm:text-right">
                  {copy.next}: {tarotCopy(neighbors.next, locale).name}
                </Link>
              ) : null}
            </nav>
          </div>
        </article>
      )}
    </Container>
  )
}

function CardSheet({ number, dossier }: { number: string; dossier: TarotDossier }) {
  const { messages } = useI18n()
  const sheet = messages.tarotGuide.sheet
  const facts = [
    [sheet.number, number],
    [sheet.keyword, dossier.keyword],
    [sheet.element, dossier.element],
    [sheet.archetype, dossier.archetype],
    [sheet.theme, dossier.theme],
  ] as const

  return (
    <div className="mt-8 max-w-2xl">
      <dl className="grid gap-3 sm:grid-cols-2">
        {facts.map(([label, value]) => (
          <div key={label} className="border-t border-line pt-3">
            <dt className="text-xs font-medium tracking-[0.14em] text-gold uppercase">{label}</dt>
            <dd className="mt-1 text-ink">{value}</dd>
          </div>
        ))}
      </dl>
      <h2 className="mt-10 text-3xl text-ink">{sheet.concept}</h2>
      <p className="mt-4 text-lg leading-relaxed text-ink-soft">{dossier.concept}</p>
      <h2 className="mt-10 text-3xl text-ink">{sheet.symbols}</h2>
      <table className="mt-4 w-full text-left text-sm">
        <caption className="sr-only">{sheet.symbols}</caption>
        <thead>
          <tr className="border-b border-line text-xs tracking-[0.14em] text-gold uppercase">
            <th scope="col" className="py-2 pr-4 font-medium">
              {sheet.symbol}
            </th>
            <th scope="col" className="py-2 font-medium">
              {sheet.meaning}
            </th>
          </tr>
        </thead>
        <tbody>
          {dossier.symbols.map((symbol) => (
            <tr key={symbol.name} className="border-b border-line">
              <th scope="row" className="py-3 pr-4 font-medium text-ink">
                {symbol.name}
              </th>
              <td className="py-3 text-ink-soft">{symbol.meaning}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2 className="mt-10 text-3xl text-ink">{sheet.book}</h2>
      <div className="mt-4 grid gap-8 sm:grid-cols-2">
        <AreaList title={sheet.upright} items={dossier.upright} />
        <AreaList title={sheet.reversed} items={dossier.reversed} />
      </div>
      <h2 className="mt-10 text-3xl text-ink">{sheet.message}</h2>
      <blockquote className="mt-4 border-l border-gold pl-4 font-serif text-2xl leading-snug text-ink">
        {dossier.message}
      </blockquote>
    </div>
  )
}

function AreaList({ title, items }: { title: string; items: TarotDossier['upright'] }) {
  return (
    <section>
      <h3 className="text-xl text-ink">{title}</h3>
      <ul className="mt-3 space-y-3">
        {items.map((item) => (
          <li key={item.area}>
            <p className="text-sm font-medium text-plum">{item.area}</p>
            <p className="text-ink-soft">{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
