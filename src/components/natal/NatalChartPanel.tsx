import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent, type RefObject } from 'react'
import { computeNatalChart, signPosition, type NatalChart } from '../../lib/natal/chart.ts'
import { placeLabel, searchBirthPlaces, type BirthPlace } from '../../lib/natal/places.ts'
import { zonedLocalToUtc } from '../../lib/natal/zoned-time.ts'
import { useI18n } from '../../i18n/useI18n.ts'
import { fill } from '../../lib/text.ts'
import { cn } from '../../lib/cn.ts'
import { Button } from '../ui/Button.tsx'
import { controlClass, Field } from '../ui/Field.tsx'
import { NatalWheel } from './NatalWheel.tsx'

interface ReadyChart {
  chart: NatalChart
  place: BirthPlace
  year: number
  month: number
  day: number
  hour: number | null
  minute: number | null
}

type FieldName = 'date' | 'time' | 'place'

function todayIso(): string {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

function parseDate(value: string): { year: number; month: number; day: number } | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  if (!match) return null
  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  const probe = new Date(Date.UTC(year, month - 1, day))
  if (probe.getUTCFullYear() !== year || probe.getUTCMonth() !== month - 1 || probe.getUTCDate() !== day) return null
  if (year < 1900 || value > todayIso()) return null
  return { year, month, day }
}

function parseTime(value: string): { hour: number; minute: number } | null {
  const match = /^(\d{2}):(\d{2})/.exec(value)
  if (!match) return null
  const hour = Number(match[1])
  const minute = Number(match[2])
  if (hour > 23 || minute > 59) return null
  return { hour, minute }
}

function describedBy(id: string, error?: string, hint?: boolean) {
  if (error) return `${id}-error`
  if (hint) return `${id}-hint`
  return undefined
}

export function NatalChartPanel({ serviceSlug }: { serviceSlug: string }) {
  const { locale, messages } = useI18n()
  const copy = messages.natalChart
  const listId = useId()
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [unknownTime, setUnknownTime] = useState(false)
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<BirthPlace | null>(null)
  const [suggestions, setSuggestions] = useState<BirthPlace[]>([])
  const [lookup, setLookup] = useState<'idle' | 'loading' | 'empty' | 'error'>('idle')
  const [activeIndex, setActiveIndex] = useState(0)
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({})
  const [formError, setFormError] = useState('')
  const [working, setWorking] = useState(false)
  const [ready, setReady] = useState<ReadyChart | null>(null)
  const resultRef = useRef<HTMLHeadingElement>(null)
  const timerRef = useRef<number | null>(null)
  const abortRef = useRef<AbortController | null>(null)

  useEffect(() => {
    if (ready) resultRef.current?.focus()
  }, [ready])

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
      abortRef.current?.abort()
    }
  }, [])

  function scheduleSearch(value: string) {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    abortRef.current?.abort()
    const trimmed = value.trim()
    if (trimmed.length < 2) {
      setSuggestions([])
      setLookup('idle')
      return
    }
    timerRef.current = window.setTimeout(() => {
      const controller = new AbortController()
      abortRef.current = controller
      setLookup('loading')
      const language = locale === 'pt-BR' ? 'pt' : 'en'
      searchBirthPlaces(trimmed, language, controller.signal)
        .then((places) => {
          if (controller.signal.aborted) return
          setSuggestions(places)
          setActiveIndex(0)
          setLookup(places.length > 0 ? 'idle' : 'empty')
        })
        .catch((error: unknown) => {
          if (controller.signal.aborted) return
          if (error instanceof DOMException && error.name === 'AbortError') return
          setSuggestions([])
          setLookup('error')
        })
    }, 280)
  }

  function choosePlace(place: BirthPlace) {
    setSelected(place)
    setQuery(placeLabel(place))
    setSuggestions([])
    setLookup('idle')
    setErrors((current) => ({ ...current, place: undefined }))
  }

  function onPlaceKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (suggestions.length === 0) return
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((current) => (current + 1) % suggestions.length)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((current) => (current - 1 + suggestions.length) % suggestions.length)
    } else if (event.key === 'Escape') {
      setSuggestions([])
    } else if (event.key === 'Enter') {
      const place = suggestions[activeIndex]
      if (!place) return
      event.preventDefault()
      choosePlace(place)
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next: Partial<Record<FieldName, string>> = {}
    const birthDate = parseDate(date)
    const birthTime = unknownTime ? { hour: 12, minute: 0 } : parseTime(time)
    if (!birthDate) next.date = copy.errors.date
    if (!birthTime) next.time = copy.errors.time
    if (!selected || query !== placeLabel(selected)) next.place = copy.errors.place
    setErrors(next)
    setFormError('')
    if (Object.keys(next).length > 0 || !birthDate || !birthTime || !selected) return

    setWorking(true)
    const zoned = zonedLocalToUtc(
      birthDate.year,
      birthDate.month,
      birthDate.day,
      birthTime.hour,
      birthTime.minute,
      selected.timezone,
    )
    if (!zoned.ok) {
      setWorking(false)
      setFormError(zoned.reason === 'gap' ? copy.errors.timeGap : copy.errors.generic)
      return
    }

    try {
      const chart = computeNatalChart({
        utc: zoned.utc,
        latitude: selected.latitude,
        longitude: selected.longitude,
        timeKnown: !unknownTime,
      })
      setReady({
        chart,
        place: selected,
        year: birthDate.year,
        month: birthDate.month,
        day: birthDate.day,
        hour: unknownTime ? null : birthTime.hour,
        minute: unknownTime ? null : birthTime.minute,
      })
    } catch {
      setFormError(copy.errors.generic)
    } finally {
      setWorking(false)
    }
  }

  const open = suggestions.length > 0
  const active = suggestions[activeIndex]

  return (
    <section className="mt-10 border border-line bg-white p-5 sm:p-8" aria-labelledby="natal-chart-title">
      <p className="text-xs font-medium tracking-[0.18em] text-plum uppercase">{copy.eyebrow}</p>
      <h2 id="natal-chart-title" className="mt-3 text-4xl text-ink sm:text-5xl">
        {copy.title}
      </h2>
      <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">{copy.lede}</p>

      <form onSubmit={(event) => void onSubmit(event)} noValidate className="mt-8 grid gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="natal-date" label={copy.date} error={errors.date}>
            <input
              id="natal-date"
              name="birthdate"
              type="date"
              autoComplete="bday"
              required
              min="1900-01-01"
              max={todayIso()}
              value={date}
              aria-invalid={Boolean(errors.date)}
              aria-describedby={describedBy('natal-date', errors.date)}
              onChange={(event) => setDate(event.target.value)}
              className={cn(controlClass, errors.date && 'border-danger')}
            />
          </Field>
          <Field id="natal-time" label={copy.time} hint={copy.timeHint} error={errors.time}>
            <input
              id="natal-time"
              name="birthtime"
              type="time"
              required={!unknownTime}
              disabled={unknownTime}
              value={time}
              aria-invalid={Boolean(errors.time)}
              aria-describedby={describedBy('natal-time', errors.time, true)}
              onChange={(event) => setTime(event.target.value)}
              className={cn(controlClass, 'disabled:opacity-50', errors.time && 'border-danger')}
            />
          </Field>
        </div>
        <label className="flex items-center gap-3 text-sm text-ink">
          <input
            type="checkbox"
            checked={unknownTime}
            onChange={(event) => {
              setUnknownTime(event.target.checked)
              setErrors((current) => ({ ...current, time: undefined }))
            }}
            className="size-4 accent-plum"
          />
          {copy.unknownTime}
        </label>
        <Field id="natal-place" label={copy.place} hint={copy.placeHint} error={errors.place}>
          <input
            id="natal-place"
            name="birthplace"
            role="combobox"
            autoComplete="off"
            aria-autocomplete="list"
            aria-expanded={open}
            aria-controls={listId}
            aria-activedescendant={open && active ? `${listId}-${active.id}` : undefined}
            value={query}
            placeholder={copy.placePlaceholder}
            aria-invalid={Boolean(errors.place)}
            aria-describedby={describedBy('natal-place', errors.place, true)}
            onChange={(event) => {
              setQuery(event.target.value)
              setSelected(null)
              scheduleSearch(event.target.value)
            }}
            onKeyDown={onPlaceKeyDown}
            className={cn(controlClass, errors.place && 'border-danger')}
          />
          {open ? (
            <ul id={listId} role="listbox" aria-label={copy.suggestions} className="mt-2 border border-line bg-ivory">
              {suggestions.map((place, index) => (
                <li key={place.id} role="presentation">
                  <button
                    id={`${listId}-${place.id}`}
                    type="button"
                    role="option"
                    aria-selected={index === activeIndex}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => choosePlace(place)}
                    className={cn(
                      'block w-full px-4 py-3 text-left text-sm',
                      index === activeIndex ? 'bg-parchment text-ink' : 'text-ink-soft',
                    )}
                  >
                    {placeLabel(place)}
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </Field>
        {lookup === 'loading' ? <p className="text-sm text-ink-soft">{copy.searching}</p> : null}
        {lookup === 'empty' ? <p className="text-sm text-ink-soft">{copy.noPlaces}</p> : null}
        {lookup === 'error' ? (
          <p className="text-sm text-danger" role="alert">
            {copy.lookupError}
          </p>
        ) : null}
        {selected && query === placeLabel(selected) ? (
          <p className="text-sm text-ink-soft">
            {copy.selectedPlace}: <span className="text-ink">{placeLabel(selected)}</span>
            {' · '}
            {fill(copy.zone, { zone: selected.timezone.replaceAll('_', ' ') })}
          </p>
        ) : null}
        {formError ? (
          <p className="text-sm text-danger" role="alert">
            {formError}
          </p>
        ) : null}
        <div>
          <Button type="submit" disabled={working}>
            {working ? copy.working : copy.submit}
          </Button>
        </div>
      </form>

      {ready ? <ChartResult ready={ready} resultRef={resultRef} serviceSlug={serviceSlug} /> : null}
    </section>
  )
}

function ChartResult({
  ready,
  resultRef,
  serviceSlug,
}: {
  ready: ReadyChart
  resultRef: RefObject<HTMLHeadingElement | null>
  serviceSlug: string
}) {
  const { locale, messages } = useI18n()
  const copy = messages.natalChart
  const { chart } = ready
  const when = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(Date.UTC(ready.year, ready.month - 1, ready.day)),
  )
  const clock =
    ready.hour === null || ready.minute === null
      ? copy.unknownTime
      : `${String(ready.hour).padStart(2, '0')}:${String(ready.minute).padStart(2, '0')}`

  function positionLabel(longitude: number) {
    const position = signPosition(longitude)
    const sign = copy.signs[position.index]
    return `${sign?.name ?? ''} ${position.deg}°${String(position.min).padStart(2, '0')}′`
  }

  return (
    <div className="mt-10 border-t border-line pt-10">
      <h3 ref={resultRef} tabIndex={-1} className="text-4xl text-ink outline-none">
        {copy.resultTitle}
      </h3>
      <p className="mt-3 text-sm text-ink-soft">
        {placeLabel(ready.place)} · {when} · {clock}
      </p>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft">{copy.resultNote}</p>
      {chart.angleStatus === 'unknown-time' ? (
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft">{copy.unknownTimeNote}</p>
      ) : null}
      {chart.angleStatus === 'unavailable' ? (
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft">{copy.anglesUnavailable}</p>
      ) : null}
      <div className="mt-8 grid items-start gap-8 xl:grid-cols-[minmax(0,320px)_1fr]">
        <div className="mx-auto w-full max-w-xs">
          <NatalWheel
            bodies={chart.bodies.map((body) => ({
              id: body.id,
              longitude: body.longitude,
              label: copy.points[body.id].mark,
            }))}
            ascendant={chart.ascendant}
            midheaven={chart.midheaven}
            houses={chart.houses}
            signLabels={copy.signs.map((sign) => sign.short)}
            ascendantLabel={copy.points.ascendant.mark}
            midheavenLabel={copy.points.midheaven.mark}
          />
        </div>
        <div>
          <h4 className="text-2xl text-ink">{copy.bodiesTitle}</h4>
          <ul className="mt-3">
            {chart.bodies.map((body) => (
              <li key={body.id} className="flex justify-between gap-4 border-t border-line py-2.5 text-sm">
                <span>{copy.points[body.id].name}</span>
                <span className="text-right text-ink-soft">
                  {positionLabel(body.longitude)}
                  {body.retrograde ? ` · ${copy.retrograde}` : ''}
                </span>
              </li>
            ))}
          </ul>
          {chart.ascendant !== null && chart.midheaven !== null ? (
            <>
              <h4 className="mt-8 text-2xl text-ink">{copy.anglesTitle}</h4>
              <ul className="mt-3">
                <li className="flex justify-between gap-4 border-t border-line py-2.5 text-sm">
                  <span>{copy.points.ascendant.name}</span>
                  <span className="text-ink-soft">{positionLabel(chart.ascendant)}</span>
                </li>
                <li className="flex justify-between gap-4 border-t border-line py-2.5 text-sm">
                  <span>{copy.points.midheaven.name}</span>
                  <span className="text-ink-soft">{positionLabel(chart.midheaven)}</span>
                </li>
              </ul>
            </>
          ) : null}
          {chart.houses ? (
            <>
              <h4 className="mt-8 text-2xl text-ink">{copy.housesTitle}</h4>
              <p className="mt-2 text-sm text-ink-soft">{copy.housesNote}</p>
              <ol className="mt-3 grid gap-x-6 sm:grid-cols-2">
                {chart.houses.map((cusp, index) => (
                  <li key={cusp} className="flex justify-between gap-4 border-t border-line py-2.5 text-sm">
                    <span>{fill(copy.house, { n: index + 1 })}</span>
                    <span className="text-ink-soft">{positionLabel(cusp)}</span>
                  </li>
                ))}
              </ol>
            </>
          ) : null}
          <Button to={`/agendamento?servico=${serviceSlug}`} variant="secondary" className="mt-8">
            {messages.services.bookThis}
          </Button>
        </div>
      </div>
    </div>
  )
}
