import { CalendarClock, LogIn, Tablet } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BookGrid } from '@/components/book'
import { SearchBar } from '@/components/common'
import {
  Button,
  Card,
  Container,
  IconBox,
  PageHeader,
  Pagination,
  Select,
} from '@/components/ui'
import { ROUTES } from '@/config/routes'
import { CATEGORIES } from '@/data/categories'
import { useBookFilters } from '@/hooks/useBookFilters'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { usePagination } from '@/hooks/usePagination'
import { pluralize } from '@/utils/format'

const CATEGORY_OPTIONS = CATEGORIES.map((c) => ({ value: c.id, label: c.name }))

const HOW_IT_WORKS = [
  { icon: LogIn, title: 'Log in', text: 'Sign in with your university account.' },
  {
    icon: Tablet,
    title: 'Request the e-book',
    text: 'Open a book and press Read e-book.',
  },
  {
    icon: CalendarClock,
    title: 'Read for 7 days',
    text: 'Read online from any device until the access ends.',
  },
]

export default function EbooksPage() {
  useDocumentTitle('E-Books')
  // base: the page always shows e-books only, whatever the visitor searches.
  const { filters, setFilter, reset, results } = useBookFilters({
    base: { ebookOnly: true },
  })
  const { pageItems, page, setPage, totalPages } = usePagination(results, 8)

  return (
    <>
      <PageHeader
        title="E-Books"
        description="Read online for 7 days"
        breadcrumbs={[{ label: 'E-Books' }]}
      />

      <Container className="space-y-12 py-10">
        <div className="grid gap-4 md:grid-cols-3">
          {HOW_IT_WORKS.map(({ icon, title, text }, index) => (
            <Card key={title} className="flex items-start gap-4">
              <IconBox icon={icon} tone="gold" size="sm" />
              <div>
                <p className="font-semibold">
                  {index + 1}. {title}
                </p>
                <p className="text-muted mt-0.5 text-sm">{text}</p>
              </div>
            </Card>
          ))}
        </div>

        <section>
          <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center">
            <SearchBar
              key={filters.query}
              defaultValue={filters.query}
              onSearch={(text) => setFilter('query', text)}
              placeholder="Search e-books..."
              className="md:max-w-xl"
            />
            <div className="md:w-56">
              <Select
                aria-label="Category"
                options={CATEGORY_OPTIONS}
                placeholder="All categories"
                value={filters.category}
                onChange={(e) => setFilter('category', e.target.value)}
              />
            </div>
          </div>
          <p className="text-muted mb-5">
            <strong className="text-ink">{pluralize(results.length, 'e-book')}</strong>{' '}
            available
          </p>
          <BookGrid
            books={pageItems}
            emptyAction={
              <Button variant="outline" onClick={reset}>
                Clear filters
              </Button>
            }
          />
          <Pagination page={page} totalPages={totalPages} onChange={setPage} />
        </section>

        <p className="text-muted text-center text-sm">
          Want to read one?{' '}
          <Link to={ROUTES.login} className="text-brand font-semibold hover:underline">
            Log in
          </Link>{' '}
          first.
        </p>
      </Container>
    </>
  )
}
