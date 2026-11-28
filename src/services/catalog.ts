import { siteConfig } from '../config/site.ts'
import { serviceCatalog } from '../data/services.ts'
import type { Service } from '../types/catalog.ts'
import { delay } from './delay.ts'
import { ApiError, apiFetch } from './http.ts'

export interface CatalogPort {
  list(): Promise<Service[]>
  getBySlug(slug: string): Promise<Service | null>
}

function isService(value: unknown): value is Service {
  if (!value || typeof value !== 'object') return false
  const record = value as Record<string, unknown>
  return typeof record.id === 'string' && typeof record.slug === 'string' && typeof record.durationMinutes === 'number'
}

export const catalogService: CatalogPort = {
  async list() {
    if (!siteConfig.apiBaseUrl) {
      await delay()
      return serviceCatalog
    }

    const payload = await apiFetch<unknown>('/services')
    if (!Array.isArray(payload) || !payload.every(isService)) {
      throw new ApiError(502, 'Unexpected services payload')
    }
    return payload
  },

  async getBySlug(slug: string) {
    if (!siteConfig.apiBaseUrl) {
      await delay()
      return serviceCatalog.find((service) => service.slug === slug) ?? null
    }

    try {
      const payload = await apiFetch<unknown>(`/services/${encodeURIComponent(slug)}`)
      if (!isService(payload)) throw new ApiError(502, 'Unexpected service payload')
      return payload
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) return null
      throw error
    }
  },
}
