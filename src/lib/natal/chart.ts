import {
  Body,
  Ecliptic,
  EclipticGeoMoon,
  GeoVector,
  MakeTime,
  SiderealTime,
  SunPosition,
  e_tilt,
} from 'astronomy-engine'

export const BODY_IDS = [
  'sun',
  'moon',
  'mercury',
  'venus',
  'mars',
  'jupiter',
  'saturn',
  'uranus',
  'neptune',
  'pluto',
] as const

export type BodyId = (typeof BODY_IDS)[number]

const PLANETS: Record<Exclude<BodyId, 'sun' | 'moon'>, Body> = {
  mercury: Body.Mercury,
  venus: Body.Venus,
  mars: Body.Mars,
  jupiter: Body.Jupiter,
  saturn: Body.Saturn,
  uranus: Body.Uranus,
  neptune: Body.Neptune,
  pluto: Body.Pluto,
}

export interface BodyPlacement {
  id: BodyId
  longitude: number
  retrograde: boolean
}

export type AngleStatus = 'shown' | 'unknown-time' | 'unavailable'

export interface NatalChart {
  angleStatus: AngleStatus
  bodies: BodyPlacement[]
  ascendant: number | null
  midheaven: number | null
  houses: number[] | null
}

export function signPosition(longitude: number): { index: number; deg: number; min: number } {
  const value = normalizeDegrees(longitude)
  let index = Math.floor(value / 30) % 12
  const within = value - index * 30
  let deg = Math.floor(within)
  let min = Math.round((within - deg) * 60)
  if (min === 60) {
    min = 0
    deg += 1
  }
  if (deg === 30) {
    deg = 0
    index = (index + 1) % 12
  }
  return { index, deg, min }
}

export function normalizeDegrees(value: number): number {
  const turns = value % 360
  return turns < 0 ? turns + 360 : turns
}

function signedDelta(from: number, to: number): number {
  return normalizeDegrees(to - from + 180) - 180
}

function geocentricLongitude(id: BodyId, date: Date): number {
  if (id === 'sun') return normalizeDegrees(SunPosition(date).elon)
  if (id === 'moon') return normalizeDegrees(EclipticGeoMoon(date).lon)
  return normalizeDegrees(Ecliptic(GeoVector(PLANETS[id], date, true)).elon)
}

export function ascendantLongitude(ramc: number, latitude: number, obliquity: number): number {
  const ramcRad = (ramc * Math.PI) / 180
  const latRad = (latitude * Math.PI) / 180
  const oblRad = (obliquity * Math.PI) / 180
  const north = Math.cos(ramcRad)
  let east = -(Math.sin(ramcRad) * Math.cos(oblRad) + Math.tan(latRad) * Math.sin(oblRad))
  if (Object.is(east, -0)) east = 0
  return normalizeDegrees((Math.atan2(north, east) * 180) / Math.PI)
}

export function midheavenLongitude(ramc: number, obliquity: number): number {
  const ramcRad = (ramc * Math.PI) / 180
  const oblRad = (obliquity * Math.PI) / 180
  const north = Math.sin(ramcRad)
  const east = Math.cos(ramcRad) * Math.cos(oblRad)
  return normalizeDegrees((Math.atan2(north, east) * 180) / Math.PI)
}

export function computeNatalChart(input: {
  utc: Date
  latitude: number
  longitude: number
  timeKnown: boolean
}): NatalChart {
  const tomorrow = new Date(input.utc.getTime() + 86_400_000)
  const bodies = BODY_IDS.map((id) => {
    const longitude = geocentricLongitude(id, input.utc)
    const ahead = geocentricLongitude(id, tomorrow)
    const retrograde = id !== 'sun' && id !== 'moon' && signedDelta(longitude, ahead) < 0
    return { id, longitude, retrograde }
  })

  if (!input.timeKnown) {
    return { angleStatus: 'unknown-time', bodies, ascendant: null, midheaven: null, houses: null }
  }
  if (Math.abs(input.latitude) >= 89) {
    return { angleStatus: 'unavailable', bodies, ascendant: null, midheaven: null, houses: null }
  }

  const ramc = normalizeDegrees(SiderealTime(input.utc) * 15 + input.longitude)
  const obliquity = e_tilt(MakeTime(input.utc)).tobl
  const ascendant = ascendantLongitude(ramc, input.latitude, obliquity)
  const midheaven = midheavenLongitude(ramc, obliquity)
  if (!Number.isFinite(ascendant) || !Number.isFinite(midheaven)) {
    return { angleStatus: 'unavailable', bodies, ascendant: null, midheaven: null, houses: null }
  }

  const houses = Array.from({ length: 12 }, (_, index) => normalizeDegrees(ascendant + index * 30))
  return { angleStatus: 'shown', bodies, ascendant, midheaven, houses }
}
