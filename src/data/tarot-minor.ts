import type { TarotCard, TarotCopy, TarotSuit } from './tarot.ts'

const AREAS_PT = ['Amor', 'Trabalho', 'Espiritualidade', 'Vida pessoal'] as const
const AREAS_EN = ['Love', 'Work', 'Spirituality', 'Personal life'] as const

export type MinorSheet = {
  name: string
  keys: [string, string, string]
  word: string
  element: string
  archetype: string
  theme: string
  concept: string
  symbols: Array<[string, string]>
  lines: [string, string, string, string]
  reversed: [string, string, string, string]
  message: string
}

export function minorCard(
  suit: TarotSuit,
  number: number,
  file: string,
  pt: MinorSheet,
  en: MinorSheet,
): TarotCard {
  const copy = (sheet: MinorSheet, areas: readonly [string, string, string, string]): TarotCopy => ({
    name: sheet.name,
    keywords: sheet.keys,
    support: sheet.concept,
    dossier: {
      keyword: sheet.word,
      element: sheet.element,
      archetype: sheet.archetype,
      theme: sheet.theme,
      concept: sheet.concept,
      symbols: sheet.symbols.map(([name, meaning]) => ({ name, meaning })),
      upright: sheet.lines.map((text, index) => ({ area: areas[index] ?? areas[0], text })),
      reversed: sheet.reversed.map((text, index) => ({ area: areas[index] ?? areas[0], text })),
      message: sheet.message,
    },
  })

  return {
    id: `${suit}-${number}`,
    arcana: 'minor',
    suit,
    number,
    image: `/tarot/${file}.png`,
    pt: copy(pt, AREAS_PT),
    en: copy(en, AREAS_EN),
  }
}
