import type { CurrencyCode, Service } from '../types/catalog.ts'

export function formatMoney(amount: number, currency: string, locale: string): string {
  const fractionDigits = Number.isInteger(amount) ? 0 : 2
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(amount)
}

export function priceFor(service: Service, currency: CurrencyCode): number | null {
  const match = service.prices.find((price) => price.currency === currency)
  return match ? match.amount : null
}
