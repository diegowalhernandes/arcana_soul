import type { Modality } from './catalog.ts'

export interface TimeSlot {
  time: string
  available: boolean
}

export interface AvailabilityQuery {
  serviceId: string
  date: string
}

export interface BookingInput {
  serviceId: string
  modality: Modality
  date: string
  time: string
  name: string
  email: string
  phone: string
  notes: string
}

export interface BookingReceipt {
  protocol: string
  source: 'simulated' | 'api'
  serviceId: string
  modality: Modality
  date: string
  time: string
  name: string
  email: string
}
