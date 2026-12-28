import { Navigate, useParams } from 'react-router-dom'
import { BookTile } from '@/components/book'
import { Container, Section } from '@/components/ui'
import { ROUTES } from '@/config/routes'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { getBookById, getSuggestedBooks } from '@/utils/books'
import BookFacts from './BookFacts'
import BookHero from './BookHero'
import BorrowingRules from './BorrowingRules'

export default function BookDetailsPage() {
  const { bookId } = useParams()
  const book = getBookById(bookId)
  useDocumentTitle(book?.title)

  // Unknown id in the URL -> go back to the catalog instead of a broken screen.
  if (!book) return <Navigate to={ROUTES.catalog} replace />

  return (
    <div className="bg-white">
      <BookHero book={book} />

      <Container className="grid grid-cols-1 gap-14 py-14 sm:py-16 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-20">
        <BookFacts book={book} />
        <BorrowingRules book={book} />
      </Container>

      <Section className="bg-tint sm:py-16">
        <h2 className="font-display text-3xl font-bold tracking-tight">
          More books like this
        </h2>
        <p className="text-muted mt-2">Same author and subject first, then top rated.</p>
        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 min-[30rem]:grid-cols-3 lg:grid-cols-6 lg:gap-x-5">
          {getSuggestedBooks(book).map((b) => (
            <li key={b.id}>
              <BookTile book={b} />
            </li>
          ))}
        </ul>
      </Section>
    </div>
  )
}
