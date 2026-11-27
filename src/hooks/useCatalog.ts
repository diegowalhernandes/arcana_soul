import { catalogService } from '../services/catalog.ts'
import { useAsync } from './useAsync.ts'

export function useServiceList() {
  return useAsync('services', () => catalogService.list())
}

export function useService(slug: string | undefined) {
  return useAsync(slug ? `service:${slug}` : '', () => catalogService.getBySlug(slug ?? ''))
}
