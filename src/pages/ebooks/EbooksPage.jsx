import { Link } from 'react-router-dom'
import { BookGrid } from '@/components/book'
import { SearchBar } from '@/components/common'
import { Button, Container, PageHeader, Pagination, Select } from '@/components/ui'
import { ROUTES } from '@/config/routes'
import { CATEGORIES } from '@/data/categories'
import { useBookFilters } from '@/hooks/useBookFilters'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { usePagination } from '@/hooks/usePagination'
import { getEbooks } from '@/utils/books'
import { pluralize } from '@/utils/format'

const CATEGORY_OPTIONS = CATEGORIES.map((c) => ({ value: c.id, label: c.name }))

const HOW_IT_WORKS = [
  { title: 'Preview for free', text: 'Read the first 5 pages without an account.' },
  { title: 'Log in', text: 'Sign in with your university account to continue.' },
  { title: 'Read for 7 days', text: 'Read online from any device until access ends.' },
]

const STATS = [
  { label: 'E-books', value: getEbooks().length },
  { label: 'Days per loan', value: 7 },
]

export default function EbooksPage() {
  useDocumentTitle('E-Books')
  // base: the page always shows e-books only, whatever the visitor searches.
  const { filters, setFilter, reset, results } = useBookFilters({
    base: { ebookOnly: true },
  })
  const { pageItems, page, setPage, totalPages } = usePagination(results, 12)

  return (
    <>
      <PageHeader
        title="Read online"
        description="Preview any e-book free, then borrow it to read the rest."
        breadcrumbs={[{ label: 'E-Books' }]}
        stats={STATS}
      />

      <Container className="space-y-12 py-10">
        <ol className="border-ink grid gap-x-8 gap-y-6 border-t-2 pt-6 md:grid-cols-3">
          {HOW_IT_WORKS.map(({ title, text }, index) => (
            <li key={title} className="flex gap-4">
              <span className="font-display text-accent text-4xl leading-none font-bold">
                {index + 1}
              </span>
              <div>
                <p className="font-semibold">{title}</p>
                <p className="text-muted mt-1 text-sm">{text}</p>
              </div>
            </li>
          ))}
        </ol>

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
            compact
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
          Want the full book?{' '}
          <Link to={ROUTES.login} className="text-brand font-semibold hover:underline">
            Log in
          </Link>{' '}
          to borrow it.
        </p>
      </Container>
    </>
  )
}
