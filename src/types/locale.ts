export const LOCALES = ['pt-BR', 'en'] as const

export type Locale = (typeof LOCALES)[number]

export function isLocale(value: string): value is Locale {
  return value === 'pt-BR' || value === 'en'
}
