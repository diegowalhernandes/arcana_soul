import { siteConfig } from '../config/site.ts'
import type { AvailabilityQuery, BookingInput, BookingReceipt, TimeSlot } from '../types/booking.ts'
import { isCurrencyCode, isModality } from '../types/catalog.ts'
import { delay } from './delay.ts'
import { ApiError, apiFetch } from './http.ts'

const TIMES = ['09:00', '11:00', '14:00', '16:00', '19:00']

export interface BookingPort {
  getAvailability(query: AvailabilityQuery): Promise<TimeSlot[]>
  create(input: BookingInput): Promise<BookingReceipt>
}

function simulatedSlots(serviceId: string, date: string): TimeSlot[] {
  let hash = 0
  const seed = `${serviceId}:${date}`
  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash * 33 + seed.charCodeAt(index)) >>> 0
  }

  return TIMES.map((time, index) => ({
    time,
    available: index === 1 || index === 3 || ((hash >> index) & 1) === 1,
  }))
}

function protocol(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let body = ''
  for (let index = 0; index < 6; index += 1) {
    body += alphabet[Math.floor(Math.random() * alphabet.length)]
  }
  return `AS-${body}`
}

function isSlotList(value: unknown): value is TimeSlot[] {
  return (
    Array.isArray(value) &&
    value.every((item) => {
      if (!item || typeof item !== 'object') return false
      const record = item as Record<string, unknown>
      return typeof record.time === 'string' && typeof record.available === 'boolean'
    })
  )
}

function isReceipt(value: unknown): value is BookingReceipt {
  if (!value || typeof value !== 'object') return false
  const record = value as Record<string, unknown>
  return (
    typeof record.protocol === 'string' &&
    (record.source === 'api' || record.source === 'simulated') &&
    typeof record.serviceId === 'string' &&
    isModality(String(record.modality)) &&
    typeof record.date === 'string' &&
    typeof record.time === 'string' &&
    typeof record.name === 'string' &&
    typeof record.email === 'string' &&
    isCurrencyCode(String(record.currency)) &&
    typeof record.amount === 'number'
  )
}

export const bookingService: BookingPort = {
  async getAvailability(query) {
    if (!siteConfig.apiBaseUrl) {
      await delay(180)
      return simulatedSlots(query.serviceId, query.date)
    }

    const params = new URLSearchParams({
      serviceId: query.serviceId,
      date: query.date,
    })
    const payload = await apiFetch<unknown>(`/availability?${params.toString()}`)
    if (!isSlotList(payload)) throw new ApiError(502, 'Unexpected availability payload')
    return payload
  },

  async create(input) {
    if (!siteConfig.apiBaseUrl) {
      await delay(320)
      return {
        protocol: protocol(),
        source: 'simulated',
        serviceId: input.serviceId,
        modality: input.modality,
        date: input.date,
        time: input.time,
        name: input.name,
        email: input.email,
        currency: input.currency,
        amount: input.amount,
      }
    }

    const payload = await apiFetch<unknown>('/bookings', {
      method: 'POST',
      body: JSON.stringify(input),
    })
    if (!isReceipt(payload)) throw new ApiError(502, 'Unexpected booking payload')
    return payload
  },
}
