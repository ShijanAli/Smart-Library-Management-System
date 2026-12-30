import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { BookCover } from '@/components/book'
import { catalogByCategoryPath } from '@/config/routes'
import { CATEGORIES } from '@/data/categories'
import { cn } from '@/utils/cn'
import { countBooksInCategory, getBooksByCategory } from '@/utils/books'
import { pluralize } from '@/utils/format'

// Where each cover lies in the preview, by how many books the subject has.
const FANS = {
  1: ['rotate-2'],
  2: ['-translate-x-[38%] -rotate-6', 'translate-x-[38%] translate-y-4 rotate-4'],
  3: [
    '-translate-x-[62%] translate-y-3 -rotate-8',
    'translate-x-[62%] translate-y-3 rotate-8',
    '-translate-y-2',
  ],
}

// Large list of subjects. Pointing at one shows its books on the right (desktop only).
export default function SubjectIndex() {
  const [activeId, setActiveId] = useState('computer-science')
  const active = CATEGORIES.find((c) => c.id === activeId)
  const books = getBooksByCategory(activeId).slice(0, 3)

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_30rem]">
      <ul className="border-ink border-t-2">
        {CATEGORIES.map((c) => {
          const selected = c.id === activeId
          return (
            <li key={c.id} className="border-line border-b">
              <Link
                to={catalogByCategoryPath(c.id)}
                onMouseEnter={() => setActiveId(c.id)}
                onFocus={() => setActiveId(c.id)}
                className={cn(
                  'flex items-center justify-between gap-4 py-3.5 transition-[padding,color] duration-200 motion-reduce:transition-none',
                  selected && 'lg:text-accent lg:pl-4',
                )}
              >
                <span className="font-display text-xl font-semibold sm:text-2xl">
                  {c.name}
                </span>
                <span className="text-muted flex shrink-0 items-center gap-3 text-sm">
                  {pluralize(countBooksInCategory(c.id), 'book')}
                  <ArrowUpRight
                    className={cn('size-5', selected && 'lg:text-accent')}
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </li>
          )
        })}
      </ul>

      <div
        className="bg-tint hidden flex-col overflow-hidden rounded-lg lg:flex"
        aria-hidden="true"
      >
        <div className="relative grid min-h-80 flex-1 place-items-center">
          {books.length === 0 && (
            <p className="font-display text-muted max-w-56 text-center text-2xl">
              This shelf is still waiting for its first book.
            </p>
          )}
          {books.map((book, i) => (
            <div key={book.id} className={cn('absolute w-44', FANS[books.length][i])}>
              <BookCover book={book} className="shadow-lift" />
            </div>
          ))}
        </div>
        <p className="bg-brand px-6 py-4 font-medium text-white">{active.description}</p>
      </div>
    </div>
  )
}
