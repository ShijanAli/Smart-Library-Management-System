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
]

const SORTERS = {
  title: (a, b) => a.title.localeCompare(b.title),
  rating: (a, b) => b.rating - a.rating,
  newest: (a, b) => new Date(b.addedAt) - new Date(a.addedAt),
}

// One filter function used by Catalog, Categories, E-books and New Arrivals.
export function filterBooks(
  books,
  {
    query = '',
    category = '',
    availableOnly = false,
    ebookOnly = false,
    sort = 'title',
  } = {},
) {
  const q = query.trim().toLowerCase()
  return books
    .filter((b) => !category || b.categoryId === category)
    .filter((b) => !availableOnly || isAvailable(b))
    .filter((b) => !ebookOnly || b.hasEbook)
    .filter(
      (b) =>
        !q ||
        [b.title, b.author, b.isbn, b.publisher].some((v) => v.toLowerCase().includes(q)),
    )
    .sort(SORTERS[sort] ?? SORTERS.title)
}
