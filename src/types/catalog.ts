export const SERVICE_CATEGORIES = ['tarot', 'lenormand', 'cartomancy', 'astrology', 'numerology', 'complementary'] as const

export type ServiceCategory = (typeof SERVICE_CATEGORIES)[number]

export const MODALITIES = ['online', 'in_person'] as const

export type Modality = (typeof MODALITIES)[number]

export interface Service {
  id: string
  slug: string
  category: ServiceCategory
  durationMinutes: number
  modalities: Modality[]
  featured: boolean
}

export function isModality(value: string): value is Modality {
  return value === 'online' || value === 'in_person'
}

export function isServiceCategory(value: string): value is ServiceCategory {
  return (SERVICE_CATEGORIES as readonly string[]).includes(value)
}
