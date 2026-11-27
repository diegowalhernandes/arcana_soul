export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path
        d="M20.2 5.2a10.6 10.6 0 1 0 5.6 18.6A8.3 8.3 0 1 1 20.2 5.2Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <circle cx="24.5" cy="8" r="0.9" fill="currentColor" />
    </svg>
  )
}
