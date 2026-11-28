export interface BirthPlace {
  id: number
  name: string
  region: string
  country: string
  latitude: number
  longitude: number
  timezone: string
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

export function placeLabel(place: BirthPlace): string {
  return [place.name, place.region, place.country].filter((part) => part.length > 0).join(', ')
}

export async function searchBirthPlaces(query: string, language: string, signal: AbortSignal): Promise<BirthPlace[]> {
  const url = new URL('https://geocoding-api.open-meteo.com/v1/search')
  url.searchParams.set('name', query)
  url.searchParams.set('count', '6')
  url.searchParams.set('language', language)
  url.searchParams.set('format', 'json')
  const response = await fetch(url, { signal, headers: { Accept: 'application/json' } })
  if (!response.ok) throw new Error('place lookup failed')
  const payload: unknown = await response.json()
  if (!isRecord(payload) || !Array.isArray(payload.results)) return []

  const places: BirthPlace[] = []
  for (const item of payload.results) {
    if (!isRecord(item)) continue
    if (typeof item.id !== 'number' || typeof item.name !== 'string') continue
    if (typeof item.latitude !== 'number' || typeof item.longitude !== 'number') continue
    if (typeof item.timezone !== 'string' || item.timezone.length === 0) continue
    places.push({
      id: item.id,
      name: item.name,
      region: typeof item.admin1 === 'string' ? item.admin1 : '',
      country: typeof item.country === 'string' ? item.country : '',
      latitude: item.latitude,
      longitude: item.longitude,
      timezone: item.timezone,
    })
  }
  return places
}
