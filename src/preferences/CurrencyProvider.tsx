import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { siteConfig } from '../config/site.ts'
import { isCurrencyCode, type CurrencyCode } from '../types/catalog.ts'
import { CurrencyContext } from './context.ts'

const STORAGE_KEY = 'arcana-soul-currency'

function readStoredCurrency(allowed: CurrencyCode[]): CurrencyCode {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    if (value && isCurrencyCode(value) && allowed.includes(value)) return value
  } catch {
    /* ignore blocked storage */
  }
  return allowed[0] ?? 'BRL'
}

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const currencies = siteConfig.currencies
  const [currency, setCurrencyState] = useState<CurrencyCode>(() => readStoredCurrency(currencies))

  const setCurrency = useCallback(
    (next: CurrencyCode) => {
      if (!currencies.includes(next)) return
      setCurrencyState(next)
      try {
        localStorage.setItem(STORAGE_KEY, next)
      } catch {
        /* preference stays in memory when storage is blocked */
      }
    },
    [currencies],
  )

  const value = useMemo(
    () => ({ currency, currencies, setCurrency }),
    [currency, currencies, setCurrency],
  )

  return <CurrencyContext value={value}>{children}</CurrencyContext>
}
