interface ClockParts {
  year: number
  month: number
  day: number
  hour: number
  minute: number
  second: number
}

function clockParts(date: Date, timeZone: string): ClockParts {
  const formatted = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).formatToParts(date)
  const bag: Record<string, string> = {}
  for (const part of formatted) {
    if (part.type !== 'literal') bag[part.type] = part.value
  }
  const hour = Number(bag.hour)
  return {
    year: Number(bag.year),
    month: Number(bag.month),
    day: Number(bag.day),
    hour: hour === 24 ? 0 : hour,
    minute: Number(bag.minute),
    second: Number(bag.second),
  }
}

function offsetMinutes(date: Date, timeZone: string): number {
  const parts = clockParts(date, timeZone)
  const asUtc = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second)
  return Math.round((asUtc - date.getTime()) / 60_000)
}

export type ZonedTimeResult = { ok: true; utc: Date } | { ok: false; reason: 'gap' | 'zone' }

export function zonedLocalToUtc(
  year: number,
  month: number,
  day: number,
  hour: number,
  minute: number,
  timeZone: string,
): ZonedTimeResult {
  try {
    const wall = Date.UTC(year, month - 1, day, hour, minute, 0)
    const first = offsetMinutes(new Date(wall), timeZone)
    const refined = wall - offsetMinutes(new Date(wall - first * 60_000), timeZone) * 60_000
    const utc = new Date(refined)
    const back = clockParts(utc, timeZone)
    const matches =
      back.year === year && back.month === month && back.day === day && back.hour === hour && back.minute === minute
    if (!matches) return { ok: false, reason: 'gap' }
    return { ok: true, utc }
  } catch {
    return { ok: false, reason: 'zone' }
  }
}
