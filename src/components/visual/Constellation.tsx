const STARS = [
  [70, 90],
  [150, 48],
  [230, 120],
  [190, 200],
  [96, 188],
  [340, 70],
  [420, 130],
  [390, 210],
  [500, 250],
  [470, 330],
  [560, 300],
]

export function Constellation({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 640 420" className={className} aria-hidden="true" fill="none">
      <path d="M70 90 L150 48 L230 120 L190 200 L96 188 Z" stroke="currentColor" strokeWidth="0.7" />
      <path d="M340 70 L420 130 L390 210 L500 250" stroke="currentColor" strokeWidth="0.7" />
      <path d="M470 330 L560 300" stroke="currentColor" strokeWidth="0.7" />
      {STARS.map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.7" fill="currentColor" />
      ))}
    </svg>
  )
}
