import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { BookCover } from '@/components/book'
import { catalogByCategoryPath } from '@/config/routes'
import { getBooksByCategory, isAvailable } from '@/utils/books'
import { pluralize } from '@/utils/format'

// One subject shown as a small bookshelf holding its own book covers.
export default function CategoryCard({ category }) {
  const books = getBooksByCategory(category.id)
  const available = books.filter(isAvailable).length

  return (
    <Link
      to={catalogByCategoryPath(category.id)}
      className="group rounded-card border-line hover:border-brand/30 hover:shadow-lift flex h-full flex-col overflow-hidden border bg-white transition-[border-color,box-shadow] duration-300"
    >
      <div className="bg-tint px-5 pt-6 pb-4" aria-hidden="true">
        <div className="flex h-28 items-end justify-center gap-1.5">
          {books.slice(0, 3).map((book) => (
            <div
              key={book.id}
              className="w-20 transition-transform duration-300 group-hover:-translate-y-2 motion-reduce:transition-none"
            >
              <BookCover book={book} />
            </div>
          ))}
          {books.length === 0 && (
            <div className="border-muted/40 text-muted grid h-full w-20 place-items-center rounded-md border border-dashed px-2 text-center text-xs">
              Coming soon
            </div>
          )}
        </div>
        {/* The shelf board the books stand on */}
        <div className="bg-brand-dark h-1.5 rounded-xs shadow-md" />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h2 className="font-display text-xl leading-snug font-semibold">
            {category.name}
          </h2>
          <ArrowUpRight
            className="text-muted group-hover:text-accent mt-1 size-5 shrink-0 transition-[color,transform] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
            aria-hidden="true"
          />
        </div>
        <p className="text-muted mt-1.5 text-sm">{category.description}</p>

        <div className="mt-auto pt-5">
          <p className="border-line flex justify-between gap-3 border-t pt-3 text-sm">
            <span className="font-semibold">{pluralize(books.length, 'book')}</span>
            <span className={available ? 'text-success' : 'text-muted'}>
              {available ? `${available} available now` : 'None on shelf yet'}
            </span>
          </p>
        </div>
      </div>
    </Link>
  )
}
