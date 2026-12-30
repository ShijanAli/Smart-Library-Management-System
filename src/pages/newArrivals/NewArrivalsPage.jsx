import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { AvailabilityBadge, BookCard, BookCover } from '@/components/book'
import { Button, Container, PageHeader, SectionHeader } from '@/components/ui'
import { ROUTES, bookPath } from '@/config/routes'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { getCategoryById, getNewArrivals } from '@/utils/books'
import { pluralize } from '@/utils/format'

const monthOf = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })

export default function NewArrivalsPage() {
  useDocumentTitle('New Arrivals')
  const books = getNewArrivals(12)
  const latestMonth = monthOf(books[0].addedAt)
  // The newest month gets big cards. Older books would leave one card per row, so they are a list.
  const latest = books.filter((b) => monthOf(b.addedAt) === latestMonth)
  const earlier = books.slice(latest.length)

  return (
    <>
      <PageHeader
        title="New on the shelf"
        description="The newest books added to the library."
        breadcrumbs={[{ label: 'New Arrivals' }]}
      />

      <Container className="space-y-16 py-12">
        <section>
          <SectionHeader
            title={latestMonth}
            description={`${pluralize(latest.length, 'new book')} this month`}
          />
          <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-5">
            {latest.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </section>

        <section>
          <SectionHeader title="Added earlier" />
          <ul className="border-ink border-t-2">
            {earlier.map((book) => (
              <li key={book.id} className="border-line border-b">
                <Link
                  to={bookPath(book.id)}
                  className="group grid grid-cols-[3.5rem_minmax(0,1fr)] items-center gap-x-5 gap-y-2 py-4 sm:grid-cols-[9rem_3.5rem_minmax(0,1fr)_auto]"
                >
                  <time
                    dateTime={book.addedAt}
                    className="text-muted hidden text-sm sm:block"
                  >
                    {monthOf(book.addedAt)}
                  </time>
                  <div aria-hidden="true">
                    <BookCover book={book} />
                  </div>
                  <div>
                    <p className="font-display group-hover:text-accent text-lg leading-snug font-semibold">
                      {book.title}
                    </p>
                    <p className="text-muted mt-1 text-sm">
                      {book.author} · {getCategoryById(book.categoryId)?.name}
                    </p>
                  </div>
                  <div className="col-start-2 sm:col-start-auto">
                    <AvailabilityBadge book={book} />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <div className="text-center">
          <Button to={ROUTES.catalog} variant="outline" size="lg" icon={ArrowRight}>
            See the full catalog
          </Button>
        </div>
      </Container>
    </>
  )
}
