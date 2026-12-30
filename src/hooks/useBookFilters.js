import { useSearchParams } from 'react-router-dom'
import { BOOKS } from '@/data/books'
import { filterBooks } from '@/utils/books'

// URL name of every filter. `category` can hold several ids: ?category=programming,business
const URL_KEYS = {
  query: 'q',
  category: 'category',
  format: 'format',
  price: 'price',
  rating: 'rating',
  language: 'language',
  year: 'year',
  availableOnly: 'available',
  sort: 'sort',
}

// Filters live in the URL (?q=clean&category=programming), so a filtered page can be
// shared, refreshed, or opened from a link like the Categories page.
// `base` lets a page lock part of the filter, e.g. E-books page: { ebookOnly: true }.
export function useBookFilters({ base = {}, source = BOOKS } = {}) {
  const [params, setParams] = useSearchParams()

  const filters = {
    query: params.get('q') ?? '',
    category: params.get('category') ?? '',
    format: params.get('format') ?? '',
    price: params.get('price') ?? '',
    rating: params.get('rating') ?? '',
    language: params.get('language') ?? '',
    year: params.get('year') ?? '',
    availableOnly: params.get('available') === '1',
    sort: params.get('sort') ?? 'title',
  }

  const setFilter = (key, value) => {
    const urlKey = URL_KEYS[key]
    const next = new URLSearchParams(params)
    const urlValue = typeof value === 'boolean' ? (value ? '1' : '') : value
    if (urlValue) next.set(urlKey, urlValue)
    else next.delete(urlKey)
    setParams(next, { replace: true })
  }

  const reset = () => setParams({}, { replace: true })

  // The data set is small, so filtering on every render is fast and keeps the code simple.
  const results = filterBooks(source, { ...filters, ...base })

  // Sorting changes the order, not which books are shown, so it does not count.
  const activeCount = Object.entries(filters).filter(
    ([key, value]) => key !== 'sort' && value,
  ).length

  return { filters, setFilter, reset, results, activeCount }
}
