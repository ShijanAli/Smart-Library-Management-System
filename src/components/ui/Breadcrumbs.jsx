import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { ROUTES } from '@/config/routes'

// items = [{ label, to? }]  - Home is added automatically. Last item has no `to`.
export default function Breadcrumbs({ items, light = false }) {
  const all = items.some((item) => item.label === 'Home' || item.to === ROUTES.home)
    ? items
    : [{ label: 'Home', to: ROUTES.home }, ...items]
  return (
    <nav
      aria-label="Breadcrumb"
      className={`flex flex-wrap items-center gap-1.5 text-sm ${light ? 'text-white/70' : 'text-muted'}`}
    >
      {all.map((item, i) => (
        <span
          key={`${item.to ?? 'current'}-${item.label}-${i}`}
          className="flex items-center gap-1.5"
        >
          {i > 0 && <ChevronRight className="size-3.5" aria-hidden="true" />}
          {item.to ? (
            <Link to={item.to} className="hover:underline">
              {item.label}
            </Link>
          ) : (
            <span className={light ? 'text-white' : 'text-ink'}>{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  )
}
