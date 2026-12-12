import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { drawTarotCards, tarotCopy, type TarotCard } from '../../data/tarot.ts'
import { useI18n } from '../../i18n/useI18n.ts'
import { Button } from '../ui/Button.tsx'
import { TarotCardFace } from './TarotCardFace.tsx'

export function SupportDraw() {
  const { locale, messages } = useI18n()
  const copy = messages.tarotGuide
  const [cards, setCards] = useState<TarotCard[] | null>(null)
  const resultRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (cards) resultRef.current?.focus()
  }, [cards])

  return (
    <section aria-labelledby="tarot-reading-title">
      <Button className="px-8" onClick={() => setCards(drawTarotCards(copy.positions.length))}>
        {cards ? copy.redraw : copy.draw}
      </Button>
      {cards ? (
        <div className="mt-10" role="status" aria-live="polite">
          <h2 ref={resultRef} id="tarot-reading-title" tabIndex={-1} className="text-4xl text-ink outline-none">
            {copy.resultTitle}
          </h2>
          <ol className="mt-8 grid gap-6">
            {cards.map((card, index) => {
              const position = copy.positions[index]
              const text = tarotCopy(card, locale)
              return (
                <li key={`${card.id}-${index}`} className="grid gap-5 border border-line bg-white p-4 sm:grid-cols-[9rem_1fr] sm:p-6">
                  <Link to={`/tarot/${card.id}`} className="mx-auto block w-36 sm:mx-0 sm:w-full">
                    <TarotCardFace card={card} locale={locale} />
                  </Link>
                  <div>
                    <p className="text-xs font-medium tracking-[0.16em] text-plum uppercase">{position?.title}</p>
                    <p className="mt-2 text-sm text-ink-soft">{position?.hint}</p>
                    <h3 className="mt-4 font-serif text-3xl text-ink">{text.name}</h3>
                    <p className="mt-3 text-xs font-medium tracking-[0.16em] text-gold uppercase">{copy.supportLabel}</p>
                    <p className="mt-2 text-lg leading-relaxed text-ink">{text.support}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      ) : (
        <h2 id="tarot-reading-title" className="sr-only">
          {copy.draw}
        </h2>
      )}
    </section>
  )
}
