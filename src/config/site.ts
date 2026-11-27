import { isCurrencyCode, type CurrencyCode } from '../types/catalog.ts'
import { isLocale, type Locale } from '../types/locale.ts'

function read(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

function parseCurrencies(value: string): CurrencyCode[] {
  const found = value
    .split(',')
    .map((item) => item.trim().toUpperCase())
    .filter(isCurrencyCode)
  const unique = [...new Set(found)]
  return unique.length > 0 ? unique : ['BRL', 'USD']
}

function httpUrl(value: string): string {
  if (!value) return ''
  try {
    const url = new URL(value)
    if (url.protocol === 'https:' || url.protocol === 'http:') return url.toString()
  } catch {
    return ''
  }
  return ''
}

function assetUrl(value: string): string {
  if (!value) return ''
  if (value.startsWith('/') && !value.startsWith('//')) return value
  return httpUrl(value)
}

function emailAddress(value: string): string {
  if (!value) return ''
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? value : ''
}

function whatsappNumber(value: string): string {
  const digits = value.replace(/\D/g, '')
  if (digits.length < 10 || digits.length > 15) return ''
  return digits
}

const localeValue = read(import.meta.env.VITE_DEFAULT_LOCALE)

export const siteConfig = {
  name: 'Arcana Soul',
  siteUrl: read(import.meta.env.VITE_SITE_URL).replace(/\/$/, ''),
  defaultLocale: (isLocale(localeValue) ? localeValue : 'pt-BR') satisfies Locale,
  professionalName: read(import.meta.env.VITE_PROFESSIONAL_NAME),
  portraitUrl: assetUrl(read(import.meta.env.VITE_PORTRAIT_URL)),
  email: emailAddress(read(import.meta.env.VITE_CONTACT_EMAIL)),
  whatsappE164: whatsappNumber(read(import.meta.env.VITE_WHATSAPP_E164)),
  instagramUrl: httpUrl(read(import.meta.env.VITE_INSTAGRAM_URL)),
  currencies: parseCurrencies(read(import.meta.env.VITE_PRICE_CURRENCIES)),
  apiBaseUrl: read(import.meta.env.VITE_API_BASE_URL).replace(/\/$/, ''),
}

export function whatsappHref(text: string): string {
  if (!siteConfig.whatsappE164) return ''
  return `https://wa.me/${siteConfig.whatsappE164}?text=${encodeURIComponent(text)}`
}
