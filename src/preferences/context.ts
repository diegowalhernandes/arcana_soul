import { createContext } from 'react'
import type { CurrencyCode } from '../types/catalog.ts'

export interface CurrencyContextValue {
  currency: CurrencyCode
  currencies: CurrencyCode[]
  setCurrency: (currency: CurrencyCode) => void
}

export const CurrencyContext = createContext<CurrencyContextValue | null>(null)
