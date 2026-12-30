import { BOOKS } from '@/data/books'
import { CATEGORIES } from '@/data/categories'

export const getBookById = (id) => BOOKS.find((b) => b.id === id)
export const getCategoryById = (id) => CATEGORIES.find((c) => c.id === id)

export const getBooksByCategory = (categoryId) =>
  BOOKS.filter((b) => b.categoryId === categoryId)
export const countBooksInCategory = (categoryId) => getBooksByCategory(categoryId).length

export const getRelatedBooks = (book, limit = 4) =>
  BOOKS.filter((b) => b.categoryId === book.categoryId && b.id !== book.id).slice(
    0,
    limit,
  )

// Books to show under one book: same author first, then same subject, then the best rated.
export const getSuggestedBooks = (book, limit = 6) => {
  const closeness = (b) =>
    b.author === book.author ? 2 : b.categoryId === book.categoryId ? 1 : 0
  return BOOKS.filter((b) => b.id !== book.id)
    .sort((a, b) => closeness(b) - closeness(a) || b.rating - a.rating)
    .slice(0, limit)
}

export const sortByNewest = (books) =>
  [...books].sort((a, b) => new Date(b.addedAt) - new Date(a.addedAt))

export const getNewArrivals = (limit = 8) => sortByNewest(BOOKS).slice(0, limit)
export const getTopRated = (limit = 4) =>
  [...BOOKS].sort((a, b) => b.rating - a.rating).slice(0, limit)
export const getEbooks = () => BOOKS.filter((b) => b.hasEbook)

export const isAvailable = (book) => book.availableCopies > 0

export const SORT_OPTIONS = [
  { value: 'title', label: 'Title (A-Z)' },
  { value: 'rating', label: 'Top rated' },
  { value: 'newest', label: 'Newest first' },
  { value: 'price-low', label: 'Price: low to high' },
  { value: 'price-high', label: 'Price: high to low' },
]

const SORTERS = {
  title: (a, b) => a.title.localeCompare(b.title),
  rating: (a, b) => b.rating - a.rating,
  newest: (a, b) => new Date(b.addedAt) - new Date(a.addedAt),
  'price-low': (a, b) => a.price - b.price,
  'price-high': (a, b) => b.price - a.price,
}

// Lowest and highest price in the list, rounded out to 50 BDT steps for the price slider.
export const PRICE_STEP = 50
export const PRICE_LIMITS = [
  Math.floor(Math.min(...BOOKS.map((b) => b.price)) / PRICE_STEP) * PRICE_STEP,
  Math.ceil(Math.max(...BOOKS.map((b) => b.price)) / PRICE_STEP) * PRICE_STEP,
]

export const LANGUAGES = [...new Set(BOOKS.map((b) => b.language))].sort()

// '300-900' -> [300, 900]. Anything else (empty, or a broken link) means the full range.
export function parsePrice(text) {
  const match = /^(\d+)-(\d+)$/.exec(text)
  return match ? [Number(match[1]), Number(match[2])] : PRICE_LIMITS
}

// 'programming,business' -> ['programming', 'business']
export const parseCategories = (text) => text.split(',').filter(Boolean)

// One filter function used by Catalog, Categories, E-books and New Arrivals.
export function filterBooks(
  books,
  {
    query = '',
    category = '',
    availableOnly = false,
    ebookOnly = false,
    format = '', // 'ebook' or 'print' (hard copy only)
    price = '', // '300-900'
    rating = '', // lowest rating
    language = '',
    year = '', // published in this year or later
    sort = 'title',
  } = {},
) {
  const q = query.trim().toLowerCase()
  const categories = parseCategories(category)
  const [minPrice, maxPrice] = parsePrice(price)
  return books
    .filter((b) => categories.length === 0 || categories.includes(b.categoryId))
    .filter((b) => !availableOnly || isAvailable(b))
    .filter((b) => !ebookOnly || b.hasEbook)
    .filter((b) => !format || b.hasEbook === (format === 'ebook'))
    .filter((b) => b.price >= minPrice && b.price <= maxPrice)
    .filter((b) => b.rating >= (Number(rating) || 0))
    .filter((b) => !language || b.language === language)
    .filter((b) => b.year >= (Number(year) || 0))
    .filter(
      (b) =>
        !q ||
        [b.title, b.author, b.isbn, b.publisher].some((v) => v.toLowerCase().includes(q)),
    )
    .sort(SORTERS[sort] ?? SORTERS.title)
}
