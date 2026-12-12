import type { TarotCard, TarotSuit } from '../../data/tarot.ts'

const ink = '#5a2c48'
const gold = '#9a7848'
const wash = '#e7d5b8'

function SuitShape({ suit }: { suit: TarotSuit }) {
  if (suit === 'wands') {
    return (
      <path d="M0 -13 V11 M-4.5 -8 H4.5 M-3.2 9 H3.2 M-4 -13 Q0 -18 4 -13 M-5 2 Q0 6 5 2" />
    )
  }
  if (suit === 'cups') {
    return <path d="M-7 -8 H7 V-3 C7 6 4 10 0 10 C-4 10 -7 6 -7 -3 Z M0 10 V14 M-4 14 H4" />
  }
  if (suit === 'swords') {
    return <path d="M0 -14 L3.2 5 H-3.2 Z M-6 6 H6 M-2.2 6 V12 H2.2 V6" />
  }
  return (
    <>
      <circle r="10" />
      <circle r="5.5" />
      <circle r="1.5" fill={gold} stroke="none" />
    </>
  )
}

function Pip({ suit, x, y, rotate, scale }: { suit: TarotSuit; x: number; y: number; rotate: number; scale: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <SuitShape suit={suit} />
    </g>
  )
}

const LAYOUTS: Record<number, Array<[number, number, number]>> = {
  1: [[50, 74, 0]],
  2: [[50, 36, 0], [50, 114, 180]],
  3: [[50, 32, 0], [50, 74, 0], [50, 116, 180]],
  4: [[30, 36, 0], [70, 36, 0], [30, 114, 180], [70, 114, 180]],
  5: [[30, 34, 0], [70, 34, 0], [50, 74, 0], [30, 114, 180], [70, 114, 180]],
  6: [[30, 32, 0], [70, 32, 0], [30, 74, 0], [70, 74, 0], [30, 116, 180], [70, 116, 180]],
  7: [[30, 28, 0], [70, 28, 0], [50, 50, 0], [30, 78, 0], [70, 78, 0], [30, 118, 180], [70, 118, 180]],
  8: [[30, 26, 0], [70, 26, 0], [30, 52, 0], [70, 52, 0], [30, 98, 180], [70, 98, 180], [30, 124, 180], [70, 124, 180]],
  9: [[30, 26, 0], [70, 26, 0], [30, 50, 0], [70, 50, 0], [50, 74, 0], [30, 100, 180], [70, 100, 180], [30, 124, 180], [70, 124, 180]],
  10: [[30, 24, 0], [70, 24, 0], [30, 46, 0], [70, 46, 0], [50, 62, 0], [50, 90, 180], [30, 106, 180], [70, 106, 180], [30, 128, 180], [70, 128, 180]],
}

function pipScale(count: number) {
  if (count === 1) return 1.7
  if (count <= 3) return 1.05
  if (count <= 6) return 0.82
  return 0.68
}

function Pips({ suit, count }: { suit: TarotSuit; count: number }) {
  const scale = pipScale(count)
  return (
    <>
      {(LAYOUTS[count] ?? []).map(([x, y, rotate]) => (
        <Pip key={`${x}-${y}-${rotate}`} suit={suit} x={x} y={y} rotate={rotate} scale={scale} />
      ))}
    </>
  )
}

function Ground({ suit }: { suit: TarotSuit }) {
  if (suit === 'wands') return <path d="M18 132 Q34 122 50 132 Q66 122 82 132" stroke={gold} />
  if (suit === 'cups') return <path d="M16 128 Q32 138 50 128 Q68 138 84 128" stroke={gold} />
  if (suit === 'swords') return <path d="M22 130 H78" stroke={gold} />
  return <circle cx="50" cy="132" r="6" stroke={gold} />
}

function Court({ suit, rank }: { suit: TarotSuit; rank: number }) {
  if (rank === 12) {
    return (
      <>
        <Ground suit={suit} />
        <ellipse cx="46" cy="108" rx="26" ry="12" />
        <path d="M68 104 Q80 92 74 78" />
        <circle cx="76" cy="74" r="5" />
        <circle cx="58" cy="62" r="7" />
        <path d="M58 69 L50 96" />
        <path d="M54 78 L34 64" />
        <Pip suit={suit} x={30} y={52} rotate={-20} scale={0.85} />
      </>
    )
  }

  const crown = rank === 14 ? 'high' : rank === 13 ? 'low' : 'none'
  return (
    <>
      <Ground suit={suit} />
      {rank >= 13 ? <path d="M28 96 H72 V128 H28 Z" fill={wash} /> : null}
      <circle cx="50" cy="58" r="8" />
      {crown === 'low' ? <path d="M40 52 L44 40 L50 48 L56 40 L60 52" stroke={gold} /> : null}
      {crown === 'high' ? <path d="M39 52 L43 38 H47 L50 46 L53 38 H57 L61 52 M50 38 V32" stroke={gold} /> : null}
      {rank >= 13 ? <path d="M50 66 L32 108 H68 Z" /> : <path d="M50 66 V108 M38 108 H62 M40 82 H64" />}
      <Pip suit={suit} x={74} y={rank >= 13 ? 88 : 78} rotate={0} scale={0.8} />
    </>
  )
}

function Star({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const points = Array.from({ length: 8 }, (_, index) => {
    const angle = (Math.PI / 4) * index - Math.PI / 2
    const radius = index % 2 === 0 ? r : r * 0.42
    return `${cx + Math.cos(angle) * radius},${cy + Math.sin(angle) * radius}`
  }).join(' ')
  return <polygon points={points} fill={wash} stroke={gold} />
}

function Major({ number }: { number: number }) {
  switch (number) {
    case 0:
      return (
        <>
          <circle cx="74" cy="36" r="12" fill={wash} stroke={gold} />
          <path d="M14 120 Q48 104 90 126" />
          <circle cx="40" cy="78" r="6" />
          <path d="M40 84 V104 M40 104 L28 120 M40 104 L54 118 M40 92 L56 98" />
          <circle cx="60" cy="96" r="4" stroke={gold} />
        </>
      )
    case 1:
      return (
        <>
          <circle cx="42" cy="42" r="8" />
          <circle cx="58" cy="42" r="8" />
          <path d="M24 98 H76 M50 52 V84" stroke={gold} />
          <Pip suit="wands" x={32} y={90} rotate={0} scale={0.38} />
          <Pip suit="cups" x={44} y={90} rotate={0} scale={0.38} />
          <Pip suit="swords" x={56} y={90} rotate={0} scale={0.38} />
          <Pip suit="pentacles" x={68} y={90} rotate={0} scale={0.38} />
        </>
      )
    case 2:
      return (
        <>
          <path d="M30 36 V122 M70 36 V122" />
          <path d="M30 78 Q50 66 70 78" stroke={gold} />
          <path d="M62 46 A12 12 0 1 0 62 74 A8 8 0 1 1 62 46" fill={wash} stroke={gold} />
        </>
      )
    case 3:
      return (
        <>
          <path d="M34 40 L42 28 L50 38 L58 28 L66 40" stroke={gold} />
          <circle cx="50" cy="86" r="26" fill={wash} />
          <path d="M38 96 V70 M50 100 V66 M62 96 V70" />
        </>
      )
    case 4:
      return (
        <>
          <path d="M18 78 L50 40 L82 78" fill={wash} />
          <path d="M30 78 H70 V122 H30 Z" />
          <path d="M40 58 L44 48 L50 56 L56 48 L60 58" stroke={gold} />
        </>
      )
    case 5:
      return (
        <>
          <path d="M26 122 V74 Q26 40 50 40 Q74 40 74 74 V122" />
          <circle cx="40" cy="86" r="6" />
          <circle cx="60" cy="86" r="6" />
          <path d="M40 92 V108 M60 92 V108 M36 78 L64 100 M64 78 L36 100" stroke={gold} />
        </>
      )
    case 6:
      return (
        <>
          <path d="M50 34 L24 96 H76 Z" fill={wash} />
          <circle cx="36" cy="78" r="5" />
          <circle cx="64" cy="78" r="5" />
          <path d="M36 84 V112 M64 84 V112" />
          <circle cx="50" cy="28" r="6" stroke={gold} />
        </>
      )
    case 7:
      return (
        <>
          <path d="M26 52 H74 V80 H26 Z" fill={wash} />
          <path d="M34 80 V118 M66 80 V118" />
          <circle cx="34" cy="122" r="8" />
          <circle cx="66" cy="122" r="8" />
          <path d="M40 62 H60" stroke={gold} />
        </>
      )
    case 8:
      return (
        <>
          <circle cx="58" cy="96" r="24" fill={wash} />
          <circle cx="34" cy="58" r="7" />
          <path d="M34 66 Q52 58 64 78" stroke={gold} />
          <circle cx="42" cy="36" r="7" />
          <circle cx="56" cy="36" r="7" />
        </>
      )
    case 9:
      return (
        <>
          <path d="M50 56 L26 124 H74 Z" fill={wash} />
          <circle cx="50" cy="52" r="7" />
          <path d="M72 36 V128" stroke={gold} />
          <circle cx="72" cy="48" r="8" />
          <circle cx="72" cy="48" r="2" fill={gold} stroke="none" />
        </>
      )
    case 10:
      return (
        <>
          <circle cx="50" cy="78" r="34" />
          <path d="M50 44 V112 M16 78 H84" stroke={gold} />
          <path d="M50 48 L56 58 H44 Z M50 108 L44 98 H56 Z M20 78 L30 72 V84 Z M80 78 L70 84 V72 Z" fill={wash} />
        </>
      )
    case 11:
      return (
        <>
          <path d="M50 28 V124 M36 40 H64" stroke={gold} />
          <path d="M24 62 H76" />
          <path d="M24 62 Q18 78 30 78 Q24 62 24 62 M76 62 Q82 78 70 78 Q76 62 76 62" />
        </>
      )
    case 12:
      return (
        <>
          <path d="M20 40 H80 M50 40 V72" />
          <circle cx="50" cy="108" r="7" />
          <path d="M50 100 V78 L32 62 M50 78 L68 96" stroke={gold} />
        </>
      )
    case 13:
      return (
        <>
          <path d="M12 104 H88" />
          <path d="M28 104 A22 22 0 0 1 72 104 Z" fill={wash} stroke={gold} />
          <path d="M64 104 V52 H84 V70 H64" />
        </>
      )
    case 14:
      return (
        <>
          <path d="M50 36 L38 56 H62 Z" fill={wash} stroke={gold} />
          <path d="M34 70 C34 96 66 80 66 108" stroke={gold} />
          <Pip suit="cups" x={28} y={78} rotate={0} scale={0.7} />
          <Pip suit="cups" x={72} y={112} rotate={0} scale={0.7} />
        </>
      )
    case 15:
      return (
        <>
          <path d="M32 100 H68 V128 H32 Z" fill={wash} />
          <path d="M50 96 C44 84 40 80 50 64 C60 80 56 84 50 96 Z" fill={gold} stroke={gold} />
          <circle cx="24" cy="112" r="7" />
          <circle cx="76" cy="112" r="7" />
        </>
      )
    case 16:
      return (
        <>
          <path d="M38 50 H62 V122 H38 Z" />
          <path d="M38 50 L50 30 L60 44 L62 50" fill={wash} />
          <path d="M72 24 L54 62 H66 L44 104" stroke={gold} />
          <circle cx="28" cy="78" r="4" />
          <circle cx="78" cy="96" r="4" />
        </>
      )
    case 17:
      return (
        <>
          <Star cx={50} cy={52} r={28} />
          <ellipse cx="50" cy="118" rx="28" ry="10" fill={wash} />
          <path d="M62 86 C70 100 58 108 50 114" stroke={gold} />
        </>
      )
    case 18:
      return (
        <>
          <circle cx="58" cy="48" r="16" stroke={gold} />
          <circle cx="66" cy="48" r="12" fill="#efe6db" stroke="none" />
          <path d="M24 72 V120 M76 72 V120 M24 72 H34 V64 H24 M76 72 H66 V64 H76" />
          <path d="M20 128 Q50 112 80 128" stroke={gold} />
        </>
      )
    case 19:
      return (
        <>
          <circle cx="50" cy="52" r="16" fill={wash} stroke={gold} />
          {Array.from({ length: 12 }, (_, index) => {
            const angle = (Math.PI / 6) * index
            const x1 = 50 + Math.cos(angle) * 20
            const y1 = 52 + Math.sin(angle) * 20
            const x2 = 50 + Math.cos(angle) * 28
            const y2 = 52 + Math.sin(angle) * 28
            return <line key={index} x1={x1} y1={y1} x2={x2} y2={y2} stroke={gold} />
          })}
          <path d="M34 96 V124 M66 96 V124" />
          <circle cx="34" cy="92" r="6" />
          <circle cx="66" cy="92" r="6" />
        </>
      )
    case 20:
      return (
        <>
          <path d="M50 28 L40 52 H60 Z" fill={wash} stroke={gold} />
          <path d="M50 28 V16 M40 40 L28 34 M60 40 L72 34" stroke={gold} />
          <path d="M24 100 H38 V128 H24 Z M44 92 H58 V128 H44 Z M64 100 H78 V128 H64 Z" />
        </>
      )
    default:
      return (
        <>
          <ellipse cx="50" cy="76" rx="28" ry="40" stroke={gold} />
          <path d="M50 52 L66 76 L50 100 L34 76 Z" fill={wash} />
          <circle cx="18" cy="36" r="4" />
          <circle cx="82" cy="36" r="4" />
          <circle cx="18" cy="116" r="4" />
          <circle cx="82" cy="116" r="4" />
        </>
      )
  }
}

export function CardIllustration({ card }: { card: TarotCard }) {
  return (
    <svg viewBox="0 0 100 150" className="h-full w-full" aria-hidden="true">
      <g fill="none" stroke={ink} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {card.arcana === 'major' ? <Major number={card.number} /> : null}
        {card.suit && card.number <= 10 ? <Pips suit={card.suit} count={card.number} /> : null}
        {card.suit && card.number > 10 ? <Court suit={card.suit} rank={card.number} /> : null}
      </g>
    </svg>
  )
}
