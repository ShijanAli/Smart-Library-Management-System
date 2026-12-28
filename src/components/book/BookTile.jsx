import { Link } from 'react-router-dom'
import { Star, Tablet } from 'lucide-react'
import { bookPath } from '@/config/routes'
import { isAvailable } from '@/utils/books'
import { cn } from '@/utils/cn'
import { formatBDT } from '@/utils/format'
import BookCover from './BookCover'

const COVER_HOVER =
  'group-hover:shadow-lift transition duration-200 group-hover:-translate-y-1 motion-reduce:transition-none'

function Availability({ book }) {
  const available = isAvailable(book)
  return (
    <span
      className={cn(
        'flex items-center gap-1.5 font-medium',
        available ? 'text-success' : 'text-danger',
      )}
    >
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      {available ? `${book.availableCopies} on shelf` : 'Borrowed'}
    </span>
  )
}

function RatingLine({ book }) {
  return (
    <span className="flex items-center gap-1">
      <Star className="fill-gold text-gold size-3.5" aria-hidden="true" />
      <span className="sr-only">Rated</span>
      <strong>{book.rating.toFixed(1)}</strong>
    </span>
  )
}

function EbookMark() {
  return (
    <span
      className="text-brand flex items-center gap-1 font-medium"
      title="Also an e-book"
    >
      <Tablet className="size-3.5" aria-hidden="true" />
      <span className="sr-only">Also an </span>E-book
    </span>
  )
}

// Small card for the grid: made to fit many books on one screen.
function GridBook({ book }) {
  return (
    <>
      <BookCover book={book} className={COVER_HOVER} />
      <h2 className="group-hover:text-accent mt-2.5 line-clamp-2 text-sm leading-snug font-semibold">
        {book.title}
      </h2>
      <p className="text-muted truncate text-[0.8125rem]">{book.author}</p>
      <p className="mt-1 flex flex-wrap items-center justify-between gap-x-2 text-[0.8125rem]">
        <span className="font-semibold">{formatBDT(book.price)}</span>
        <RatingLine book={book} />
      </p>
      <p className="mt-0.5 flex flex-wrap items-center justify-between gap-x-1 text-xs">
        <Availability book={book} />
        {book.hasEbook && <EbookMark />}
      </p>
    </>
  )
}

// One line per book for the list: easy to compare price, rating and copies.
function ListBook({ book }) {
  return (
    <>
      <BookCover book={book} className={cn(COVER_HOVER, 'w-14 shrink-0')} />
      <div className="min-w-0 flex-1 md:flex md:items-center md:gap-6">
        <div className="min-w-0 flex-1">
          <h2 className="group-hover:text-accent leading-snug font-semibold">
            {book.title}
          </h2>
          <p className="text-muted text-sm">
            {book.author}, {book.year}
          </p>
          <p className="text-muted hidden truncate text-sm xl:block">
            {book.description}
          </p>
        </div>
        <p className="mt-1 flex flex-wrap items-center gap-x-4 text-sm md:mt-0 md:grid md:w-64 md:shrink-0 md:grid-cols-2 md:gap-y-1">
          <span className="font-semibold">{formatBDT(book.price)}</span>
          <RatingLine book={book} />
          <Availability book={book} />
          {book.hasEbook && <EbookMark />}
        </p>
      </div>
    </>
  )
}

// Compact book for long lists. Default is a small card, `list` makes it one line.
export default function BookTile({ book, list = false }) {
  return (
    <Link
      to={bookPath(book.id)}
      className={cn('group', list ? 'flex items-center gap-4 py-3' : 'block')}
    >
      {list ? <ListBook book={book} /> : <GridBook book={book} />}
    </Link>
  )
}
