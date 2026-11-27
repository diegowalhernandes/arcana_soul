import { createContext } from 'react'
import type { Messages } from './messages.ts'
import type { Locale } from '../types/locale.ts'

export interface I18nContextValue {
  locale: Locale
  messages: Messages
  setLocale: (locale: Locale) => void
}

export const I18nContext = createContext<I18nContextValue | null>(null)
