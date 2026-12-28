import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Star } from 'lucide-react'
import { BookCover } from '@/components/book'
import { bookPath } from '@/config/routes'
import { BOOKS } from '@/data/books'
import { cn } from '@/utils/cn'
import { filterBooks } from '@/utils/books'

const VIEWS = [
  { id: 'all', label: 'All books', filter: {} },
  { id: 'shelf', label: 'On the shelf now', filter: { availableOnly: true } },
  { id: 'ebook', label: 'Read online', filter: { ebookOnly: true } },
]

// The best rated books, with a switch to narrow them down.
// Six fill the 2 and 3 column grids; the wide 5 column row hides the last one.
export default function ReaderPicks() {
  const [viewId, setViewId] = useState('all')
  const { filter } = VIEWS.find((v) => v.id === viewId)
  const books = filterBooks(BOOKS, { ...filter, sort: 'rating' }).slice(0, 6)

  return (
    <>
      <div
        className="mb-10 flex flex-wrap gap-2"
        role="group"
        aria-label="Filter top rated books"
      >
        {VIEWS.map((v) => (
          <button
            key={v.id}
            type="button"
            aria-pressed={v.id === viewId}
            onClick={() => setViewId(v.id)}
            className={cn(
              'h-11 rounded-lg px-4 font-semibold transition-colors',
              v.id === viewId
                ? 'bg-brand text-white'
                : 'text-brand bg-white hover:bg-white/60',
            )}
          >
            {v.label}
          </button>
        ))}
      </div>
      <ul className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-7">
        {books.map((book) => (
          <li key={book.id} className="lg:nth-6:hidden">
            <Link to={bookPath(book.id)} className="group block">
              <BookCover
                book={book}
                className="group-hover:shadow-lift transition duration-200 group-hover:-translate-y-2 motion-reduce:transition-none"
              />
              <p className="mt-4 flex items-center gap-1.5 text-sm">
                <Star className="fill-gold text-gold size-4" aria-hidden="true" />
                <strong>{book.rating.toFixed(1)}</strong>
                <span className="text-muted">from {book.ratingCount} readers</span>
              </p>
              <h3 className="font-display group-hover:text-accent mt-1 text-lg leading-snug font-semibold">
                {book.title}
              </h3>
              <p className="text-muted text-sm">{book.author}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
