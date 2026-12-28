import { EmptyState } from '@/components/ui'
import BookCard from './BookCard'

// <BookGrid books={list} /> - responsive grid + a friendly empty state.
export default function BookGrid({ books, emptyAction }) {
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
    <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 xl:grid-cols-4">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  )
}
