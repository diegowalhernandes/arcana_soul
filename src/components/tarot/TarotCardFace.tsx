import { tarotCopy, type TarotCard, type TarotSuit } from '../../data/tarot.ts'
import type { Locale } from '../../types/locale.ts'

const ROMAN = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI']

function faceMark(card: TarotCard, locale: Locale): string {
  if (card.arcana === 'major') return ROMAN[card.number] ?? String(card.number)
  if (card.number === 1) return 'A'
  if (card.number <= 10) return String(card.number)
  const courts = locale === 'en' ? ['P', 'Kn', 'Q', 'K'] : ['P', 'C', 'Ra', 'Re']
  return courts[card.number - 11] ?? String(card.number)
}

function SuitMark({ suit }: { suit: TarotSuit | null }) {
  if (suit === 'wands') {
    return <path d="M16 4v24M12 8h8M13 28h6" />
  }
  if (suit === 'cups') {
    return <path d="M9 8h14v6c0 6-3 10-7 10s-7-4-7-10V8zM16 24v4M12 28h8" />
  }
  if (suit === 'swords') {
    return <path d="M16 4v20M12 28h8M16 24l-6 4M16 24l6 4" />
  }
  if (suit === 'pentacles') {
    return <path d="M16 6a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM16 10v12M10 16h12" />
  }
  return <circle cx="16" cy="16" r="6" />
}

function PlaceholderMark() {
  return (
    <svg viewBox="0 0 100 150" className="h-full w-full" aria-hidden="true">
      <g transform="translate(0 28)">
        <path
          d="M62 48c-12-8-28-2-32 12-4 16 6 30 22 32 8 1 16-1 22-6-10 8-26 6-34-4-10-12-6-30 8-38 6-3 10-2 14 4z"
          fill="#9a7848"
        />
        <path
          d="M50 22l1.6 4.8 5 .6-3.8 3.2 1.2 4.8L50 32.8 46 35.4l1.2-4.8-3.8-3.2 5-.6z"
          fill="#5a2c48"
        />
      </g>
    </svg>
  )
}

export function TarotCardFace({ card, locale }: { card: TarotCard; locale: Locale }) {
  const copy = tarotCopy(card, locale)
  if (card.image) {
    return <img src={card.image} alt={copy.name} className="aspect-[2/3.2] w-full border border-line bg-[#140c18] object-contain" />
  }
  return (
    <span className="flex aspect-[2/3.2] flex-col border border-line bg-parchment p-2 text-ink">
      <span className="flex items-center justify-between px-1 text-[10px] tracking-[0.14em] text-gold uppercase">
        <span>{faceMark(card, locale)}</span>
        <svg viewBox="0 0 32 32" className="h-3.5 w-3.5 text-plum" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <SuitMark suit={card.suit} />
        </svg>
      </span>
      <span className="mt-1 flex min-h-0 flex-1 items-center justify-center border border-line/80 bg-ivory">
        <PlaceholderMark />
      </span>
      <span className="line-clamp-2 px-1 pt-1.5 text-center font-serif text-sm leading-tight">{copy.name}</span>
    </span>
  )
}
