import { normalizeDegrees } from '../../lib/natal/chart.ts'

interface WheelBody {
  id: string
  longitude: number
  label: string
}

interface Props {
  bodies: WheelBody[]
  ascendant: number | null
  midheaven: number | null
  houses: number[] | null
  signLabels: string[]
  ascendantLabel: string
  midheavenLabel: string
}

const CENTER = 200

function point(longitude: number, origin: number, radius: number) {
  const angle = ((180 + (longitude - origin)) * Math.PI) / 180
  return {
    x: CENTER + radius * Math.cos(angle),
    y: CENTER - radius * Math.sin(angle),
  }
}

function bodyRadii(bodies: WheelBody[]): Map<string, number> {
  const sorted = [...bodies].sort((a, b) => normalizeDegrees(a.longitude) - normalizeDegrees(b.longitude))
  const levels = [118, 136, 100]
  const radii = new Map<string, number>()
  let level = 0
  let previous = -999
  for (const body of sorted) {
    const longitude = normalizeDegrees(body.longitude)
    if (longitude - previous < 10) level = (level + 1) % levels.length
    else level = 0
    radii.set(body.id, levels[level] ?? 118)
    previous = longitude
  }
  if (sorted.length > 1) {
    const first = sorted[0]
    const last = sorted[sorted.length - 1]
    if (first && last && normalizeDegrees(first.longitude) + 360 - normalizeDegrees(last.longitude) < 10) {
      radii.set(first.id, levels[1] ?? 136)
    }
  }
  return radii
}

export function NatalWheel({
  bodies,
  ascendant,
  midheaven,
  houses,
  signLabels,
  ascendantLabel,
  midheavenLabel,
}: Props) {
  const origin = ascendant ?? 0
  const radii = bodyRadii(bodies)

  return (
    <svg viewBox="-28 -28 456 456" role="img" aria-hidden="true" className="h-auto w-full">
      <circle cx={CENTER} cy={CENTER} r="190" fill="#efe6db" />
      <circle cx={CENTER} cy={CENTER} r="190" fill="none" stroke="#9a7848" strokeWidth="1" />
      <circle cx={CENTER} cy={CENTER} r="156" fill="none" stroke="#e3dacd" />
      <circle cx={CENTER} cy={CENTER} r="78" fill="#f7f3ed" stroke="#e3dacd" />
      {Array.from({ length: 36 }, (_, index) => {
        const longitude = index * 10
        const outer = point(longitude, origin, 190)
        const inner = point(longitude, origin, index % 3 === 0 ? 156 : 178)
        return (
          <line
            key={longitude}
            x1={inner.x}
            y1={inner.y}
            x2={outer.x}
            y2={outer.y}
            stroke={index % 3 === 0 ? '#9a7848' : '#e3dacd'}
            strokeWidth={index % 3 === 0 ? 1 : 0.6}
          />
        )
      })}
      {signLabels.map((label, index) => {
        const spot = point(index * 30 + 15, origin, 172)
        return (
          <text
            key={label}
            x={spot.x}
            y={spot.y}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="#5e5466"
            fontFamily="Cormorant Garamond, Palatino, serif"
            fontSize="13"
          >
            {label}
          </text>
        )
      })}
      {houses?.map((cusp, index) => {
        const inner = point(cusp, origin, 78)
        const outer = point(cusp, origin, 156)
        const number = point(cusp + 15, origin, 58)
        return (
          <g key={cusp}>
            <line x1={inner.x} y1={inner.y} x2={outer.x} y2={outer.y} stroke="#e3dacd" />
            <text
              x={number.x}
              y={number.y}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#9a7848"
              fontFamily="Outfit, sans-serif"
              fontSize="10"
            >
              {index + 1}
            </text>
          </g>
        )
      })}
      {ascendant !== null ? (
        <Axis longitude={ascendant} origin={origin} label={ascendantLabel} color="#9a7848" />
      ) : null}
      {midheaven !== null ? (
        <Axis longitude={midheaven} origin={origin} label={midheavenLabel} color="#5a2c48" />
      ) : null}
      {bodies.map((body) => {
        const spot = point(body.longitude, origin, radii.get(body.id) ?? 118)
        return (
          <g key={body.id}>
            <circle cx={spot.x} cy={spot.y} r="10" fill="#f7f3ed" stroke="#5a2c48" strokeWidth="0.8" />
            <text
              x={spot.x}
              y={spot.y}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#321824"
              fontFamily="Outfit, sans-serif"
              fontSize="8"
            >
              {body.label}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

function Axis({
  longitude,
  origin,
  label,
  color,
}: {
  longitude: number
  origin: number
  label: string
  color: string
}) {
  const inner = point(longitude, origin, 24)
  const outer = point(longitude, origin, 190)
  const caption = point(longitude, origin, 214)
  return (
    <g>
      <line x1={inner.x} y1={inner.y} x2={outer.x} y2={outer.y} stroke={color} strokeWidth="1.2" />
      <text
        x={caption.x}
        y={caption.y}
        textAnchor="middle"
        dominantBaseline="middle"
        fill={color}
        fontFamily="Outfit, sans-serif"
        fontSize="9"
      >
        {label}
      </text>
    </g>
  )
}
