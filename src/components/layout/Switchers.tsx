import { cn } from '../../lib/cn.ts'
import { useI18n } from '../../i18n/useI18n.ts'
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
