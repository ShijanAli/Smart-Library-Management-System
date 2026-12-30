import { useState } from 'react'
import { LayoutGrid, List } from 'lucide-react'
import { BookFilters } from '@/components/book'
import { Container, Select } from '@/components/ui'
import { useBookFilters } from '@/hooks/useBookFilters'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { SORT_OPTIONS } from '@/utils/books'
import { cn } from '@/utils/cn'
import { pluralize } from '@/utils/format'
import ActiveFilters from './ActiveFilters'
import CatalogResults from './CatalogResults'

const VIEWS = [
  { id: 'grid', label: 'Show as grid', icon: LayoutGrid },
  { id: 'list', label: 'Show as list', icon: List },
]

export default function CatalogPage() {
  useDocumentTitle('Catalog')
  const bookFilters = useBookFilters()
  const { filters, setFilter, reset, results } = bookFilters
  const [view, setView] = useState('grid')

  return (
    <div className="bg-white">
      {/* Title, count and order share one slim bar, so the books start high on the screen. */}
      <header className="bg-brand text-white">
        <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-3">
          <div className="flex items-baseline gap-3">
            <h1 className="font-display text-2xl font-bold sm:text-3xl">Catalog</h1>
            <p className="text-white/80" aria-live="polite">
              {pluralize(results.length, 'book')}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Select
              aria-label="Sort by"
              options={SORT_OPTIONS}
              value={filters.sort}
              onChange={(e) => setFilter('sort', e.target.value)}
              className="w-46 rounded-lg font-medium"
            />
            {VIEWS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                aria-label={label}
                aria-pressed={view === id}
                onClick={() => setView(id)}
                className={cn(
                  'focus-visible:outline-gold grid size-11 place-items-center rounded-lg transition-colors',
                  view === id ? 'bg-gold text-ink' : 'text-white hover:bg-white/15',
                )}
              >
                <Icon className="size-5" aria-hidden="true" />
              </button>
            ))}
          </div>
        </Container>
      </header>

      <Container className="grid grid-cols-1 gap-6 py-6 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-9">
        {/* On large screens the filters stay in view and scroll on their own. */}
        <aside
          aria-label="Search and filters"
          className="lg:sticky lg:top-20 lg:-ml-1 lg:max-h-[calc(100vh-6rem)] lg:[scrollbar-width:thin] lg:self-start lg:overflow-y-auto lg:py-1 lg:pr-3 lg:pl-1"
        >
          <BookFilters {...bookFilters} />
          {/* Soft edge that hints there are more filters below */}
          <div
            className="pointer-events-none sticky -bottom-1 hidden h-12 bg-linear-to-t from-white to-transparent lg:block"
            aria-hidden="true"
          />
        </aside>

        <section aria-label="Books" className="relative lg:pt-1">
          <ActiveFilters filters={filters} setFilter={setFilter} reset={reset} />
          <CatalogResults
            searchKey={JSON.stringify(filters)}
            books={results}
            list={view === 'list'}
            onReset={reset}
          />
        </section>
      </Container>
    </div>
  )
}
