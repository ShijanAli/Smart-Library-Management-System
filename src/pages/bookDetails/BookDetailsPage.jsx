import { BookCheck, BookmarkPlus, Tablet } from 'lucide-react'
import { Navigate, useParams } from 'react-router-dom'
import { AvailabilityBadge, BookCover, BookGrid } from '@/components/book'
import {
  Badge,
  Breadcrumbs,
  Button,
  Card,
  Container,
  Rating,
  SectionHeader,
} from '@/components/ui'
import { ROUTES } from '@/config/routes'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { formatBDT, formatDate } from '@/utils/format'
import { getBookById, getCategoryById, getRelatedBooks, isAvailable } from '@/utils/books'

export default function BookDetailsPage() {
  const { bookId } = useParams()
  const book = getBookById(bookId)
  useDocumentTitle(book?.title)

  // Unknown id in the URL -> go back to the catalog instead of a broken screen.
  if (!book) return <Navigate to={ROUTES.catalog} replace />

  const category = getCategoryById(book.categoryId)
  const related = getRelatedBooks(book)

  const details = [
    ['Publisher', book.publisher],
    ['Year', book.year],
    ['ISBN', book.isbn],
    ['Pages', book.pages],
    ['Language', book.language],
    ['Book price', formatBDT(book.price)],
    ['Added to library', formatDate(book.addedAt)],
  ]

  return (
    <Container className="py-8 sm:py-12">
      <Breadcrumbs
        items={[{ label: 'Catalog', to: ROUTES.catalog }, { label: book.title }]}
      />

      <div className="mt-6 grid gap-8 md:grid-cols-[18rem_1fr] lg:gap-12">
        <BookCover book={book} className="mx-auto w-full max-w-xs md:max-w-none" />

        <div>
          <div className="flex flex-wrap items-center gap-2">
            {category && <Badge tone="neutral">{category.name}</Badge>}
            {book.hasEbook && <Badge icon={Tablet}>E-book available</Badge>}
          </div>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            {book.title}
          </h1>
          <p className="text-muted mt-1 text-lg">by {book.author}</p>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
            <Rating value={book.rating} count={book.ratingCount} size="lg" />
            <AvailabilityBadge book={book} detailed />
          </div>

          <p className="mt-6 max-w-2xl leading-7">{book.description}</p>

          {/* Guests can look but not borrow, so every action asks them to log in. */}
          <div className="mt-7 flex flex-wrap gap-3">
            {isAvailable(book) ? (
              <Button to={ROUTES.login} size="lg" icon={BookCheck}>
                Borrow this book
              </Button>
            ) : (
              <Button to={ROUTES.login} size="lg" variant="gold" icon={BookmarkPlus}>
                Reserve (join waiting list)
              </Button>
            )}
            {book.hasEbook && (
              <Button to={ROUTES.login} size="lg" variant="outline" icon={Tablet}>
                Read e-book
              </Button>
            )}
          </div>
          <p className="text-muted mt-3 text-sm">
            Log in to borrow, reserve or read online.
          </p>

          <Card padded={false} className="mt-8 overflow-hidden">
            <dl className="divide-line divide-y">
              {details.map(([label, value]) => (
                <div key={label} className="grid grid-cols-[9rem_1fr] gap-3 px-5 py-3">
                  <dt className="text-muted">{label}</dt>
                  <dd className="font-medium break-words">{value}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <SectionHeader
            title="Related books"
            description={`More from ${category?.name}`}
          />
          <BookGrid books={related} />
        </section>
      )}
    </Container>
  )
}
