import { cn } from '../../lib/cn.ts'
import { useI18n } from '../../i18n/useI18n.ts'
import { useCurrency } from '../../preferences/useCurrency.ts'
import type { CurrencyCode } from '../../types/catalog.ts'
import type { Locale } from '../../types/locale.ts'

export function LanguageSwitcher({ tone }: { tone: 'light' | 'dark' }) {
  const { locale, setLocale, messages } = useI18n()
  const options: { id: Locale; label: string }[] = [
    { id: 'pt-BR', label: messages.language.pt },
    { id: 'en', label: messages.language.en },
  ]

  return (
    <div role="group" aria-label={messages.language.label} className="flex items-center gap-1">
      {options.map((option) => {
        const active = option.id === locale
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={active}
            onClick={() => setLocale(option.id)}
            className={cn(
              'min-h-11 min-w-11 px-2 text-xs font-medium tracking-[0.14em]',
              active
                ? tone === 'light'
                  ? 'text-gold-soft'
                  : 'text-plum'
                : tone === 'light'
                  ? 'text-ivory/60 hover:text-ivory'
                  : 'text-ink-soft hover:text-ink',
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

export function CurrencySwitcher({ tone }: { tone: 'light' | 'dark' }) {
  const { currency, currencies, setCurrency } = useCurrency()
  const { messages } = useI18n()
  if (currencies.length < 2) return null

  return (
    <div role="group" aria-label={messages.currency.label} className="flex items-center gap-1">
      {currencies.map((code) => {
        const active = code === currency
        return (
          <button
            key={code}
            type="button"
            aria-pressed={active}
            onClick={() => setCurrency(code as CurrencyCode)}
            className={cn(
              'min-h-11 px-2 text-xs font-medium tracking-[0.12em]',
              active
                ? tone === 'light'
                  ? 'text-gold-soft'
                  : 'text-plum'
                : tone === 'light'
                  ? 'text-ivory/60 hover:text-ivory'
                  : 'text-ink-soft hover:text-ink',
            )}
          >
            {code}
          </button>
        )
      })}
    </div>
  )
}
