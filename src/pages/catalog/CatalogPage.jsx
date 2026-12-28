import { BookFilters, BookGrid } from '@/components/book'
import { SearchBar } from '@/components/common'
import { Button, Container, PageHeader, Pagination } from '@/components/ui'
import { useBookFilters } from '@/hooks/useBookFilters'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { usePagination } from '@/hooks/usePagination'
import { pluralize } from '@/utils/format'

const PAGE_SIZE = 8

export default function CatalogPage() {
  useDocumentTitle('Catalog')
  const bookFilters = useBookFilters()
  const { filters, setFilter, reset, results } = bookFilters
  const { pageItems, page, setPage, totalPages } = usePagination(results, PAGE_SIZE)

  return (
    <>
      <PageHeader
        title="Catalog"
        description="Search and filter every book in the library"
        breadcrumbs={[{ label: 'Catalog' }]}
      >
        {/* key: the box shows the new text again after "Clear filters" */}
        <SearchBar
          key={filters.query}
          defaultValue={filters.query}
          onSearch={(text) => setFilter('query', text)}
          className="max-w-2xl"
        />
      </PageHeader>

      <Container className="grid gap-8 py-10 lg:grid-cols-[17rem_1fr]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <BookFilters {...bookFilters} />
        </aside>

        <section aria-live="polite">
          <p className="text-muted mb-5">
            Showing{' '}
            <strong className="text-ink">{pluralize(results.length, 'book')}</strong>
            {filters.query && <> for &ldquo;{filters.query}&rdquo;</>}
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
      </Container>
    </>
  )
}
