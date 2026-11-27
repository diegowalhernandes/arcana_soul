import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { cn } from '../../lib/cn.ts'

type Variant = 'primary' | 'inverse' | 'secondary' | 'ghost'

const variants: Record<Variant, string> = {
  primary: 'bg-plum text-ivory hover:bg-plum-deep',
  inverse: 'bg-gold-soft text-ink hover:bg-ivory',
  secondary: 'border border-current bg-transparent hover:bg-current/10',
  ghost: 'bg-transparent underline decoration-gold/70 underline-offset-4 hover:decoration-gold',
}

type Props = {
  variant?: Variant
  className?: string
  children: ReactNode
  to?: string
  href?: string
  type?: 'button' | 'submit'
  disabled?: boolean
  onClick?: () => void
  target?: string
  rel?: string
}

export function Button({
  variant = 'primary',
  className,
  children,
  to,
  href,
  type = 'button',
  disabled,
  onClick,
  target,
  rel,
}: Props) {
  const classes = cn(
    'inline-flex min-h-11 items-center justify-center px-5 py-2.5 text-center text-sm font-medium tracking-wide transition disabled:cursor-not-allowed disabled:opacity-50',
    variants[variant],
    className,
  )

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} target={target} rel={rel} onClick={onClick}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  )
}
