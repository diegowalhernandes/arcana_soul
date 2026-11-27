import { siteConfig } from '../config/site.ts'
import type { ContactInput, ContactReceipt } from '../types/contact.ts'
import { delay } from './delay.ts'
import { ApiError, apiFetch } from './http.ts'

export interface ContactPort {
  submit(input: ContactInput): Promise<ContactReceipt>
}

function reference(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let body = ''
  for (let index = 0; index < 6; index += 1) {
    body += alphabet[Math.floor(Math.random() * alphabet.length)]
  }
  return `MSG-${body}`
}

function isReceipt(value: unknown): value is ContactReceipt {
  if (!value || typeof value !== 'object') return false
  const record = value as Record<string, unknown>
  return typeof record.id === 'string' && (record.source === 'api' || record.source === 'simulated')
}

export const contactService: ContactPort = {
  async submit(input) {
    if (!siteConfig.apiBaseUrl) {
      await delay(280)
      return { id: reference(), source: 'simulated' }
    }

    const payload = await apiFetch<unknown>('/contact', {
      method: 'POST',
      body: JSON.stringify(input),
    })
    if (!isReceipt(payload)) throw new ApiError(502, 'Unexpected contact payload')
    return payload
  },
}
