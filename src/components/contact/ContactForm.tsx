import { useEffect, useRef, useState, type FormEvent } from 'react'
import { contactService } from '../../services/contact.ts'
import { useI18n } from '../../i18n/useI18n.ts'
import { cn } from '../../lib/cn.ts'
import { isEmail } from '../../lib/validation.ts'
import type { ContactReceipt } from '../../types/contact.ts'
import { Button } from '../ui/Button.tsx'
import { controlClass, Field } from '../ui/Field.tsx'

interface Values {
  name: string
  email: string
  subject: string
  message: string
}

const EMPTY: Values = { name: '', email: '', subject: '', message: '' }

function describedBy(id: string, error?: string) {
  return error ? `${id}-error` : undefined
}

export function ContactForm() {
  const { messages } = useI18n()
  const copy = messages.contact
  const [values, setValues] = useState<Values>(EMPTY)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [receipt, setReceipt] = useState<ContactReceipt | null>(null)
  const successRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (receipt) successRef.current?.focus()
  }, [receipt])

  function validate(): Record<string, string> {
    const next: Record<string, string> = {}
    if (values.name.trim().length < 2) next.name = copy.errors.name
    if (!isEmail(values.email)) next.email = copy.errors.email
    if (values.subject.trim().length < 3) next.subject = copy.errors.subject
    if (values.message.trim().length < 12) next.message = copy.errors.message
    return next
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0) return
    setSubmitting(true)
    setSubmitError('')
    try {
      const result = await contactService.submit({
        name: values.name.trim(),
        email: values.email.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
      })
      setReceipt(result)
    } catch {
      setSubmitError(copy.errors.generic)
    } finally {
      setSubmitting(false)
    }
  }

  if (receipt) {
    return (
      <div role="status" className="border border-line bg-parchment p-6 sm:p-8">
        <p className="text-xs font-medium tracking-[0.18em] text-plum uppercase">{messages.flags.simulated}</p>
        <h2 ref={successRef} tabIndex={-1} className="mt-4 text-4xl text-ink outline-none">
          {copy.successTitle}
        </h2>
        <p className="mt-4 leading-relaxed text-ink-soft">{copy.successBody}</p>
        <p className="mt-6 text-sm text-ink-soft">
          {copy.reference}: <span className="text-ink">{receipt.id}</span>
        </p>
        <Button
          className="mt-8"
          onClick={() => {
            setReceipt(null)
            setValues(EMPTY)
          }}
        >
          {copy.another}
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={(event) => void onSubmit(event)} noValidate className="grid gap-5">
      <Field id="contact-name" label={copy.name} error={errors.name}>
        <input
          id="contact-name"
          name="name"
          autoComplete="name"
          value={values.name}
          placeholder={copy.placeholders.name}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={describedBy('contact-name', errors.name)}
          onChange={(event) => setValues((current) => ({ ...current, name: event.target.value }))}
          className={cn(controlClass, errors.name && 'border-danger')}
        />
      </Field>
      <Field id="contact-email" label={copy.email} error={errors.email}>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          placeholder={copy.placeholders.email}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={describedBy('contact-email', errors.email)}
          onChange={(event) => setValues((current) => ({ ...current, email: event.target.value }))}
          className={cn(controlClass, errors.email && 'border-danger')}
        />
      </Field>
      <Field id="contact-subject" label={copy.subject} error={errors.subject}>
        <input
          id="contact-subject"
          name="subject"
          value={values.subject}
          placeholder={copy.placeholders.subject}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={describedBy('contact-subject', errors.subject)}
          onChange={(event) => setValues((current) => ({ ...current, subject: event.target.value }))}
          className={cn(controlClass, errors.subject && 'border-danger')}
        />
      </Field>
      <Field id="contact-message" label={copy.message} error={errors.message}>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          value={values.message}
          placeholder={copy.placeholders.message}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describedBy('contact-message', errors.message)}
          onChange={(event) => setValues((current) => ({ ...current, message: event.target.value }))}
          className={cn(controlClass, 'py-3', errors.message && 'border-danger')}
        />
      </Field>
      {submitError ? <p className="text-sm text-danger">{submitError}</p> : null}
      <Button type="submit" disabled={submitting}>
        {submitting ? copy.sending : copy.submit}
      </Button>
    </form>
  )
}
