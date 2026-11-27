export const CURRENCIES = ['BRL', 'USD', 'EUR'] as const

export type CurrencyCode = (typeof CURRENCIES)[number]

export const SERVICE_CATEGORIES = ['tarot', 'lenormand', 'cartomancy', 'complementary'] as const

export type ServiceCategory = (typeof SERVICE_CATEGORIES)[number]

export const MODALITIES = ['online', 'in_person'] as const

export type Modality = (typeof MODALITIES)[number]

export interface Money {
  currency: CurrencyCode
  amount: number
}

export interface Service {
  id: string
  slug: string
  category: ServiceCategory
  durationMinutes: number
  modalities: Modality[]
  prices: Money[]
  featured: boolean
  priceStatus: 'illustrative'
}

export function isCurrencyCode(value: string): value is CurrencyCode {
  return (CURRENCIES as readonly string[]).includes(value)
}

export function isModality(value: string): value is Modality {
  return value === 'online' || value === 'in_person'
}

export function isServiceCategory(value: string): value is ServiceCategory {
  return (SERVICE_CATEGORIES as readonly string[]).includes(value)
}
