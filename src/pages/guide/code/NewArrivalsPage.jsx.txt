import { Plus } from 'lucide-react'
import { BookGrid } from '@/components/book'
import { Button, Container, PageHeader, SectionHeader } from '@/components/ui'
import { ROUTES } from '@/config/routes'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { getNewArrivals } from '@/utils/books'
import { pluralize } from '@/utils/format'

const monthOf = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })

// [book, book, ...] (newest first) -> [{ month: 'November 2026', books: [...] }, ...]
function groupByMonth(books) {
  const groups = new Map()
  for (const book of books) {
    const month = monthOf(book.addedAt)
    groups.set(month, [...(groups.get(month) ?? []), book])
  }
  return [...groups].map(([month, items]) => ({ month, books: items }))
}

export default function NewArrivalsPage() {
  useDocumentTitle('New Arrivals')
  const groups = groupByMonth(getNewArrivals(12))

  return (
    <>
      <PageHeader
        title="New Arrivals"
        description="The newest books added to our shelves"
        breadcrumbs={[{ label: 'New Arrivals' }]}
      />

      <Container className="space-y-14 py-12">
        {groups.map(({ month, books }) => (
          <section key={month}>
            <SectionHeader
              eyebrow={`Added in ${month}`}
              title={pluralize(books.length, 'new book')}
              className="mb-6 sm:mb-6"
            />
            <BookGrid books={books} />
          </section>
        ))}
        <div className="text-center">
          <Button to={ROUTES.catalog} variant="outline" size="lg" icon={Plus}>
            See the full catalog
          </Button>
        </div>
      </Container>
    </>
  )
}
