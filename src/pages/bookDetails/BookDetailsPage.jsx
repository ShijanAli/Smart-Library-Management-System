import { Navigate, useParams } from 'react-router-dom'
import { PagePlaceholder } from '@/components/common'
import { ROUTES } from '@/config/routes'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { getBookById } from '@/utils/books'

export default function BookDetailsPage() {
  const { bookId } = useParams()
  const book = getBookById(bookId)
  useDocumentTitle(book?.title)

  // Unknown id in the URL -> show the 404 page instead of a broken screen.
  if (!book) return <Navigate to={ROUTES.catalog} replace />

  return (
    <PagePlaceholder
      title={book.title}
      description={`by ${book.author}`}
      todo={[
        'Cover (BookCover), title, author, Rating, AvailabilityBadge detailed',
        'Details table: publisher, year, ISBN, pages, language',
        'Buttons: Borrow / Reserve / Read e-book (ask the user to log in)',
        'Related books with getRelatedBooks(book) and BookGrid',
      ]}
    />
  )
}
