import { Link } from 'react-router'
import { useI18n } from '../../i18n/useI18n.ts'

export function Breadcrumb({ items }: { items: { label: string; to?: string }[] }) {
  const { messages } = useI18n()
  return (
    <nav aria-label={messages.nav.breadcrumb} className="text-sm text-ink-soft">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-2">
            {index > 0 ? <span aria-hidden="true">/</span> : null}
            {item.to ? (
              <Link to={item.to} className="hover:text-plum">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-ink">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
