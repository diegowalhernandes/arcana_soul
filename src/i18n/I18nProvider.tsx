import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { isLocale, type Locale } from '../types/locale.ts'
import { I18nContext } from './context.ts'
import { getMessages } from './index.ts'

const STORAGE_KEY = 'arcana-soul-locale'

function readStoredLocale(): Locale | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value && isLocale(value) ? value : null
  } catch {
    return null
  }
}

function detectLocale(): Locale {
  const stored = readStoredLocale()
  if (stored) return stored
  const configured = import.meta.env.VITE_DEFAULT_LOCALE
  if (typeof configured === 'string') {
    const value = configured.trim()
    if (isLocale(value)) return value
  }
  if (typeof navigator !== 'undefined' && navigator.language.toLowerCase().startsWith('en')) return 'en'
  return 'pt-BR'
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(detectLocale)

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* preference stays in memory when storage is blocked */
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  const value = useMemo(
    () => ({ locale, messages: getMessages(locale), setLocale }),
    [locale, setLocale],
  )

  return <I18nContext value={value}>{children}</I18nContext>
}
