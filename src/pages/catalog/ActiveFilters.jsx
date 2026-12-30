import { X } from 'lucide-react'
import { getCategoryById, parseCategories, parsePrice } from '@/utils/books'
import { formatBDT } from '@/utils/format'

// Turns the filters into a list of { label, clear: [filterKey, newValue] }.
function getChips(filters) {
  const categories = parseCategories(filters.category)
  const [low, high] = parsePrice(filters.price)
  return [
    filters.query && { label: `“${filters.query}”`, clear: ['query', ''] },
    filters.format && {
      label: filters.format === 'ebook' ? 'E-book' : 'Hard copy only',
      clear: ['format', ''],
    },
    filters.availableOnly && {
      label: 'On the shelf now',
      clear: ['availableOnly', false],
    },
    ...categories.map((id) => ({
      label: getCategoryById(id)?.name ?? id,
      clear: ['category', categories.filter((c) => c !== id).join(',')],
    })),
    filters.price && {
      label: `${low} to ${formatBDT(high)}`,
      clear: ['price', ''],
    },
    filters.rating && { label: `Rated ${filters.rating}+`, clear: ['rating', ''] },
    filters.language && { label: filters.language, clear: ['language', ''] },
    filters.year && { label: `${filters.year} or later`, clear: ['year', ''] },
  ].filter(Boolean)
}

// Every filter in use, as a button that removes just that one.
export default function ActiveFilters({ filters, setFilter, reset }) {
  const chips = getChips(filters)
  if (chips.length === 0) return null

  return (
    <ul className="mb-5 flex flex-wrap items-center gap-2" aria-label="Filters in use">
      {chips.map(({ label, clear }) => (
        <li
          key={`${clear[0]}-${label}`}
          className="transition duration-300 motion-reduce:transition-none starting:scale-90 starting:opacity-0"
        >
          <button
            type="button"
            onClick={() => setFilter(...clear)}
            aria-label={`Remove filter ${label}`}
            className="border-brand/30 text-brand hover:bg-tint inline-flex h-9 max-w-full items-center gap-1.5 rounded-lg border bg-white px-3 text-sm font-semibold"
          >
            <span className="max-w-56 truncate">{label}</span>
            <X className="size-4 shrink-0" aria-hidden="true" />
          </button>
        </li>
      ))}
      <li>
        <button
          type="button"
          onClick={reset}
          className="decoration-gold text-brand h-9 px-2 text-sm font-semibold underline decoration-2 underline-offset-4"
        >
          Clear all
        </button>
      </li>
    </ul>
  )
}
