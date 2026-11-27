import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { bookingService } from '../../services/booking.ts'
import { lookup } from '../../content/lookup.ts'
import { useAsync } from '../../hooks/useAsync.ts'
import { useI18n } from '../../i18n/useI18n.ts'
import { formatDate, parseISODate, toISODate, upcomingDates } from '../../lib/dates.ts'
import { formatMoney, priceFor } from '../../lib/money.ts'
import { cn } from '../../lib/cn.ts'
import { fill } from '../../lib/text.ts'
import { digitCount, isEmail } from '../../lib/validation.ts'
import { useCurrency } from '../../preferences/useCurrency.ts'
import type { BookingReceipt } from '../../types/booking.ts'
import type { Modality, Service } from '../../types/catalog.ts'
import { Button } from '../ui/Button.tsx'
import { controlClass, Field } from '../ui/Field.tsx'
import { ProvisionalNotice } from '../ui/ProvisionalNotice.tsx'

interface Draft {
  serviceId: string
  modality: Modality | ''
  date: string
  time: string
  name: string
  email: string
  phone: string
  notes: string
}

function createDraft(services: Service[], slug: string): Draft {
  const match = services.find((service) => service.slug === slug)
  if (!match) return EMPTY
  return { ...EMPTY, serviceId: match.id, modality: keepModality(match, '') }
}

const EMPTY: Draft = {
  serviceId: '',
  modality: '',
  date: '',
  time: '',
  name: '',
  email: '',
  phone: '',
  notes: '',
}

function keepModality(service: Service, modality: Modality | ''): Modality | '' {
  if (service.modalities.length === 1) return service.modalities[0]
  if (modality && service.modalities.includes(modality)) return modality
  return ''
}

function describedBy(id: string, hint: boolean, error?: string) {
  const ids = [hint ? `${id}-hint` : '', error ? `${id}-error` : ''].filter(Boolean)
  return ids.length > 0 ? ids.join(' ') : undefined
}

export function BookingWizard({ services }: { services: Service[] }) {
  const { locale, messages } = useI18n()
  const { currency } = useCurrency()
  const [params] = useSearchParams()
  const requestedSlug = params.get('servico') ?? ''
  const [step, setStep] = useState(0)
  const [draft, setDraft] = useState<Draft>(() => createDraft(services, requestedSlug))
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null)
  const successRef = useRef<HTMLHeadingElement>(null)
  const copy = messages.booking
  const days = upcomingDates(14)
  const selected = services.find((service) => service.id === draft.serviceId) ?? null
  const amount = selected ? priceFor(selected, currency) : null
  const availability = useAsync(selected && draft.date ? `${selected.id}:${draft.date}` : '', () =>
    bookingService.getAvailability({ serviceId: selected?.id ?? '', date: draft.date }),
  )

  useEffect(() => {
    if (receipt) successRef.current?.focus()
  }, [receipt])

  function chooseService(service: Service) {
    setDraft((current) => ({
      ...current,
      serviceId: service.id,
      modality: keepModality(service, current.modality),
      time: '',
    }))
    setErrors({})
  }

  function validate(currentStep: number): Record<string, string> {
    const next: Record<string, string> = {}
    if (currentStep === 0) {
      if (!selected) next.service = copy.errors.service
      if (selected && !draft.modality) next.modality = copy.errors.modality
      if (selected && amount === null) next.price = copy.errors.price
    }
    if (currentStep === 1) {
      if (!draft.date) next.date = copy.errors.date
      if (!draft.time) next.time = copy.errors.time
    }
    if (currentStep === 2) {
      if (draft.name.trim().length < 2) next.name = copy.errors.name
      if (!isEmail(draft.email)) next.email = copy.errors.email
      if (digitCount(draft.phone) < 8 || digitCount(draft.phone) > 15) next.phone = copy.errors.phone
      if (draft.notes.trim().length > 800) next.notes = copy.errors.notes
    }
    return next
  }

  function goNext() {
    const next = validate(step)
    setErrors(next)
    if (Object.keys(next).length === 0) setStep((value) => Math.min(value + 1, 3))
  }

  async function submit() {
    if (!selected || !draft.modality || amount === null) return
    const next = validate(2)
    setErrors(next)
    if (Object.keys(next).length > 0) {
      setStep(2)
      return
    }
    setSubmitting(true)
    setSubmitError('')
    try {
      const result = await bookingService.create({
        serviceId: selected.id,
        modality: draft.modality,
        date: draft.date,
        time: draft.time,
        name: draft.name.trim(),
        email: draft.email.trim(),
        phone: draft.phone.trim(),
        notes: draft.notes.trim(),
        currency,
        amount,
      })
      setReceipt(result)
    } catch {
      setSubmitError(copy.errors.generic)
    } finally {
      setSubmitting(false)
    }
  }

  if (receipt && selected) {
    const serviceCopy = lookup(messages.services.items, selected.id)
    const parsed = parseISODate(receipt.date)
    return (
      <div role="status" className="border border-line bg-parchment p-6 sm:p-10">
        <p className="text-xs font-medium tracking-[0.18em] text-plum uppercase">{messages.flags.simulated}</p>
        <h2 ref={successRef} tabIndex={-1} className="mt-4 text-4xl text-ink outline-none sm:text-5xl">
          {copy.successTitle}
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">{copy.successBody}</p>
        <dl className="mt-8 grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-xs tracking-[0.14em] text-gold uppercase">{copy.protocol}</dt>
            <dd className="mt-1 font-serif text-3xl text-ink">{receipt.protocol}</dd>
          </div>
          <div>
            <dt className="text-xs tracking-[0.14em] text-gold uppercase">{copy.noPayment}</dt>
            <dd className="mt-1 text-ink">{formatMoney(receipt.amount, receipt.currency, locale)}</dd>
          </div>
          <div>
            <dt className="text-xs tracking-[0.14em] text-gold uppercase">{copy.rows.service}</dt>
            <dd className="mt-1 text-ink">{serviceCopy?.title ?? selected.slug}</dd>
          </div>
          <div>
            <dt className="text-xs tracking-[0.14em] text-gold uppercase">{copy.rows.time}</dt>
            <dd className="mt-1 text-ink">
              {parsed ? formatDate(parsed, locale, { dateStyle: 'medium' }) : receipt.date} · {receipt.time}
            </dd>
          </div>
        </dl>
        <div className="mt-8">
          <Button to="/">{messages.nav.home}</Button>
        </div>
      </div>
    )
  }

  const selectedCopy = selected ? lookup(messages.services.items, selected.id) : undefined
  const parsedDate = draft.date ? parseISODate(draft.date) : null

  return (
    <div className="space-y-8">
      <ProvisionalNotice title={messages.flags.simulated}>{copy.notice}</ProvisionalNotice>
      <p className="text-xs font-medium tracking-[0.16em] text-plum uppercase">
        {fill(copy.stepLabel, { current: step + 1, total: copy.steps.length })}
      </p>
      <ol className="grid grid-cols-4 gap-2">
        {copy.steps.map((label, index) => (
          <li key={label}>
            <button
              type="button"
              disabled={index > step}
              onClick={() => {
                if (index < step) setStep(index)
              }}
              className={cn(
                'w-full border-t-2 py-3 text-left text-xs tracking-[0.12em] uppercase disabled:cursor-not-allowed',
                index === step ? 'border-plum text-plum' : index < step ? 'border-gold text-ink' : 'border-line text-ink-soft',
              )}
            >
              {label}
            </button>
          </li>
        ))}
      </ol>

      {step === 0 ? (
        <div className="space-y-8">
          <fieldset>
            <legend className="text-2xl text-ink">{copy.serviceLegend}</legend>
            <div className="mt-4 grid gap-3">
              {services.map((service) => {
                const item = lookup(messages.services.items, service.id)
                const active = draft.serviceId === service.id
                return (
                  <button
                    key={service.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => chooseService(service)}
                    className={cn(
                      'border px-4 py-4 text-left transition',
                      active ? 'border-plum bg-white' : 'border-line hover:border-gold',
                    )}
                  >
                    <span className="block font-serif text-2xl text-ink">{item?.title ?? service.slug}</span>
                    <span className="mt-1 block text-sm text-ink-soft">
                      {service.durationMinutes} min · {service.modalities.map((itemKey) => messages.modalities[itemKey]).join(' · ')}
                    </span>
                  </button>
                )
              })}
            </div>
            {errors.service ? <p className="mt-3 text-sm text-danger">{errors.service}</p> : null}
          </fieldset>

          {selected ? (
            <fieldset>
              <legend className="text-2xl text-ink">{copy.modalityLegend}</legend>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                {selected.modalities.map((modality) => (
                  <button
                    key={modality}
                    type="button"
                    aria-pressed={draft.modality === modality}
                    onClick={() => setDraft((current) => ({ ...current, modality }))}
                    className={cn(
                      'min-h-12 flex-1 border px-4 text-sm',
                      draft.modality === modality ? 'border-plum bg-white text-ink' : 'border-line text-ink-soft',
                    )}
                  >
                    {messages.modalities[modality]}
                  </button>
                ))}
              </div>
              {errors.modality ? <p className="mt-3 text-sm text-danger">{errors.modality}</p> : null}
              {errors.price ? <p className="mt-3 text-sm text-danger">{errors.price}</p> : null}
            </fieldset>
          ) : null}
        </div>
      ) : null}

      {step === 1 ? (
        <div className="space-y-8">
          <fieldset>
            <legend className="text-2xl text-ink">{copy.dateLegend}</legend>
            <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
              {days.map((day) => {
                const iso = toISODate(day)
                const active = draft.date === iso
                return (
                  <button
                    key={iso}
                    type="button"
                    aria-pressed={active}
                    aria-label={formatDate(day, locale, { weekday: 'long', day: 'numeric', month: 'long' })}
                    onClick={() => setDraft((current) => ({ ...current, date: iso, time: '' }))}
                    className={cn(
                      'min-w-20 shrink-0 border px-3 py-3 text-center',
                      active ? 'border-plum bg-plum text-ivory' : 'border-line bg-white text-ink',
                    )}
                  >
                    <span className="block text-[11px] tracking-[0.12em] uppercase">
                      {formatDate(day, locale, { weekday: 'short' })}
                    </span>
                    <span className="mt-1 block font-serif text-2xl">{formatDate(day, locale, { day: '2-digit' })}</span>
                  </button>
                )
              })}
            </div>
            {errors.date ? <p className="mt-3 text-sm text-danger">{errors.date}</p> : null}
          </fieldset>
          <fieldset>
            <legend className="text-2xl text-ink">{copy.timeLegend}</legend>
            <p className="mt-2 text-sm text-ink-soft">{copy.timezone}</p>
            {!draft.date ? null : availability.status === 'loading' || availability.status === 'idle' ? (
              <p role="status" className="mt-4 text-sm text-ink-soft">
                {copy.loadingSlots}
              </p>
            ) : null}
            {availability.status === 'error' ? (
              <div className="mt-4">
                <p className="text-sm text-danger">{messages.states.errorBody}</p>
                <Button className="mt-3" onClick={availability.reload}>
                  {messages.states.retry}
                </Button>
              </div>
            ) : null}
            {availability.status === 'success' ? (
              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {availability.data.map((slot) => (
                  <button
                    key={slot.time}
                    type="button"
                    disabled={!slot.available}
                    aria-pressed={draft.time === slot.time}
                    onClick={() => setDraft((current) => ({ ...current, time: slot.time }))}
                    className={cn(
                      'min-h-12 border px-3 text-sm',
                      draft.time === slot.time
                        ? 'border-plum bg-plum text-ivory'
                        : 'border-line bg-white text-ink disabled:cursor-not-allowed disabled:text-ink-soft/50',
                    )}
                  >
                    {slot.time}
                    {!slot.available ? <span className="mt-1 block text-[10px] tracking-wider uppercase">{copy.unavailable}</span> : null}
                  </button>
                ))}
              </div>
            ) : null}
            {availability.status === 'success' && availability.data.every((slot) => !slot.available) ? (
              <p className="mt-3 text-sm text-ink-soft">{copy.noSlots}</p>
            ) : null}
            {errors.time ? <p className="mt-3 text-sm text-danger">{errors.time}</p> : null}
          </fieldset>
        </div>
      ) : null}

      {step === 2 ? (
        <div className="grid gap-5">
          <Field id="booking-name" label={copy.name} error={errors.name}>
            <input
              id="booking-name"
              name="name"
              autoComplete="name"
              value={draft.name}
              placeholder={copy.placeholders.name}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={describedBy('booking-name', false, errors.name)}
              onChange={(event) => setDraft((current) => ({ ...current, name: event.target.value }))}
              className={cn(controlClass, errors.name && 'border-danger')}
            />
          </Field>
          <Field id="booking-email" label={copy.email} error={errors.email}>
            <input
              id="booking-email"
              name="email"
              type="email"
              autoComplete="email"
              value={draft.email}
              placeholder={copy.placeholders.email}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={describedBy('booking-email', false, errors.email)}
              onChange={(event) => setDraft((current) => ({ ...current, email: event.target.value }))}
              className={cn(controlClass, errors.email && 'border-danger')}
            />
          </Field>
          <Field id="booking-phone" label={copy.phone} error={errors.phone}>
            <input
              id="booking-phone"
              name="tel"
              type="tel"
              autoComplete="tel"
              value={draft.phone}
              placeholder={copy.placeholders.phone}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={describedBy('booking-phone', false, errors.phone)}
              onChange={(event) => setDraft((current) => ({ ...current, phone: event.target.value }))}
              className={cn(controlClass, errors.phone && 'border-danger')}
            />
          </Field>
          <Field id="booking-notes" label={copy.notes} hint={copy.notesHint} error={errors.notes}>
            <textarea
              id="booking-notes"
              name="notes"
              rows={4}
              value={draft.notes}
              placeholder={copy.placeholders.notes}
              aria-invalid={Boolean(errors.notes)}
              aria-describedby={describedBy('booking-notes', true, errors.notes)}
              onChange={(event) => setDraft((current) => ({ ...current, notes: event.target.value }))}
              className={cn(controlClass, 'py-3', errors.notes && 'border-danger')}
            />
          </Field>
        </div>
      ) : null}

      {step === 3 && selected && draft.modality ? (
        <div>
          <h2 className="text-3xl text-ink">{copy.reviewLegend}</h2>
          <dl className="mt-6 divide-y divide-line border-y border-line">
            {[
              [copy.rows.service, selectedCopy?.title ?? selected.slug],
              [copy.rows.modality, messages.modalities[draft.modality]],
              [copy.rows.date, parsedDate ? formatDate(parsedDate, locale, { dateStyle: 'full' }) : draft.date],
              [copy.rows.time, draft.time],
              [copy.rows.name, draft.name],
              [copy.rows.email, draft.email],
              [copy.rows.phone, draft.phone],
              [copy.rows.notes, draft.notes.trim() || copy.emptyNotes],
              [copy.rows.price, amount === null ? messages.currency.missing : formatMoney(amount, currency, locale)],
            ].map(([label, value]) => (
              <div key={label} className="grid gap-1 py-4 sm:grid-cols-[180px_1fr]">
                <dt className="text-sm text-ink-soft">{label}</dt>
                <dd className="text-ink">{value}</dd>
              </div>
            ))}
          </dl>
          {submitError ? <p className="mt-4 text-sm text-danger">{submitError}</p> : null}
        </div>
      ) : null}

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        {step > 0 ? (
          <Button variant="secondary" className="text-ink" onClick={() => setStep((value) => value - 1)}>
            {messages.cta.back}
          </Button>
        ) : (
          <span />
        )}
        {step < 3 ? (
          <Button onClick={goNext}>{messages.cta.continue}</Button>
        ) : (
          <Button onClick={() => void submit()} disabled={submitting}>
            {submitting ? copy.sending : copy.submit}
          </Button>
        )}
      </div>
      <p className="text-sm text-ink-soft">
        <Link to="/politicas/cancelamento" className="underline decoration-gold/70 underline-offset-4">
          {lookup(messages.policies.entries, 'cancelamento')?.title}
        </Link>
      </p>
    </div>
  )
}
