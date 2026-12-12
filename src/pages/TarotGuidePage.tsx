import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { SupportDraw } from '../components/tarot/SupportDraw.tsx'
import { TarotCardFace } from '../components/tarot/TarotCardFace.tsx'
import { Container } from '../components/ui/Container.tsx'
import { PageHeader } from '../components/ui/PageHeader.tsx'
import { SUITS, tarotCopy, tarotDeck, type TarotSuit } from '../data/tarot.ts'
import { usePageMeta } from '../hooks/usePageMeta.ts'
import { useI18n } from '../i18n/useI18n.ts'
import { cn } from '../lib/cn.ts'

const FILTERS = ['all', 'major', ...SUITS] as const

type Filter = (typeof FILTERS)[number]

function matchesFilter(suit: TarotSuit | null, arcana: 'major' | 'minor', filter: Filter) {
  if (filter === 'all') return true
  if (filter === 'major') return arcana === 'major'
  return suit === filter
}

export function TarotGuidePage() {
  const { locale, messages } = useI18n()
  const copy = messages.tarotGuide
  const [filter, setFilter] = useState<Filter>('all')
  const [query, setQuery] = useState('')
  usePageMeta(messages.meta.tarotTitle, messages.meta.tarotDescription)

  const visible = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase(locale)
    return tarotDeck.filter((card) => {
      if (!matchesFilter(card.suit, card.arcana, filter)) return false
      if (!needle) return true
      return tarotCopy(card, locale).name.toLocaleLowerCase(locale).includes(needle)
    })
  }, [filter, locale, query])

  return (
    <>
      <PageHeader eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} />
      <Container className="space-y-16 py-12 sm:py-16">
        <SupportDraw />

        <section aria-labelledby="tarot-index-title">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 id="tarot-index-title" className="text-4xl text-ink">
                {copy.indexTitle}
              </h2>
              <p className="mt-3 max-w-xl text-ink-soft">{copy.indexLede}</p>
            </div>
            <div className="w-full md:max-w-xs">
              <label htmlFor="tarot-search" className="mb-2 block text-sm font-medium text-ink">
                {copy.searchLabel}
              </label>
              <input
                id="tarot-search"
                type="search"
                value={query}
                placeholder={copy.searchPlaceholder}
                onChange={(event) => setQuery(event.target.value)}
                className="w-full min-h-12 border border-line bg-white px-4 text-base text-ink outline-none placeholder:text-ink-soft focus-visible:border-plum"
              />
            </div>
          </div>
          <div role="group" aria-label={copy.indexTitle} className="mt-6 flex gap-2 overflow-x-auto pb-1">
            {FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
                className={cn(
                  'min-h-11 shrink-0 border px-4 text-sm',
                  filter === item ? 'border-plum bg-plum text-ivory' : 'border-line bg-white text-ink',
                )}
              >
                {copy.filters[item]}
              </button>
            ))}
          </div>
          {visible.length === 0 ? <p className="mt-8 text-ink-soft">{copy.empty}</p> : null}
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {visible.map((card) => (
              <li key={card.id}>
                <Link to={`/tarot/${card.id}`} className="block transition hover:-translate-y-0.5">
                  <TarotCardFace card={card} locale={locale} />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </>
  )
}
