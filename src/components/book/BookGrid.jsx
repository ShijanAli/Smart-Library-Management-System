import { EmptyState } from '@/components/ui'
import BookCard from './BookCard'
import { cn } from '@/utils/cn'

// <BookGrid books={list} /> - responsive grid + a friendly empty state.
// `compact` shows smaller cards, more per row, with a "Read preview" button (e-books).
export default function BookGrid({ books, emptyAction, compact = false }) {
  if (books.length === 0) {
    return (
      <EmptyState
        title="No books found"
        description="Try a different keyword or clear the filters."
        action={emptyAction}
      />
    )
  }
  return (
    <div
      className={cn(
        'grid grid-cols-2',
        compact
          ? 'gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6'
          : 'gap-4 sm:gap-6 md:grid-cols-3 xl:grid-cols-4',
      )}
    >
      {books.map((book) => (
        <BookCard key={book.id} book={book} compact={compact} />
      ))}
    </div>
  )
}
