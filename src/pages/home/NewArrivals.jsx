import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { AvailabilityBadge, BookCover } from '@/components/book'
import { Button } from '@/components/ui'
import { bookPath } from '@/config/routes'
import { getNewArrivals } from '@/utils/books'
import { formatDate } from '@/utils/format'

// The newest book gets the big spot, the next four are listed by the date they arrived.
export default function NewArrivals() {
  const [newest, ...others] = getNewArrivals(5)

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
      <article className="bg-ink grid grid-cols-1 items-center gap-8 rounded-lg p-6 text-white sm:grid-cols-[13rem_minmax(0,1fr)] sm:p-10 xl:grid-cols-[16rem_minmax(0,1fr)]">
        <BookCover book={newest} className="w-44 sm:w-full" />
        <div>
          <p className="text-gold font-semibold">Arrived {formatDate(newest.addedAt)}</p>
          <h3 className="font-display mt-2 text-3xl leading-tight font-bold sm:text-4xl">
            {newest.title}
          </h3>
          <p className="mt-1 text-white/75">{newest.author}</p>
          <p className="mt-5 text-lg leading-relaxed text-white/90">
            {newest.description}
          </p>
          <Button
            to={bookPath(newest.id)}
            variant="gold"
            iconRight={ArrowRight}
            className="mt-7 rounded-lg"
          >
            See the book
          </Button>
        </div>
      </article>

      <ul className="flex flex-col justify-between">
        {others.map((book) => (
          <li key={book.id} className="border-ink/15 border-t first:border-t-0">
            <Link to={bookPath(book.id)} className="group flex items-center gap-5 py-4">
              <BookCover
                book={book}
                className="w-18 shrink-0 transition-transform duration-200 group-hover:-translate-y-1 group-hover:-rotate-3 motion-reduce:transition-none"
              />
              <div className="min-w-0 flex-1">
                <h3 className="font-display group-hover:text-accent line-clamp-2 text-lg leading-snug font-semibold">
                  {book.title}
                </h3>
                <p className="text-muted text-sm">{book.author}</p>
                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <AvailabilityBadge book={book} />
                  <span className="text-muted text-sm">{formatDate(book.addedAt)}</span>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
