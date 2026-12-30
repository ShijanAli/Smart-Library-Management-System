import { useState } from 'react'
import { Search, SlidersHorizontal, Star } from 'lucide-react'
import { Button, Checkbox, Input, RangeSlider, Select } from '@/components/ui'
import { CATEGORIES } from '@/data/categories'
import { useDraft } from '@/hooks/useDraft'
import {
  countBooksInCategory,
  LANGUAGES,
  parseCategories,
  parsePrice,
  PRICE_LIMITS,
  PRICE_STEP,
} from '@/utils/books'
import { cn } from '@/utils/cn'
import { formatBDT } from '@/utils/format'

const FORMATS = [
  { value: '', label: 'All' },
  { value: 'ebook', label: 'E-book' },
  { value: 'print', label: 'Hard copy only' },
]
const RATINGS = [
  { value: '', label: 'Any' },
  { value: '4.3', label: '4.3+', icon: Star },
  { value: '4.5', label: '4.5+', icon: Star },
  { value: '4.7', label: '4.7+', icon: Star },
]
const LANGUAGE_OPTIONS = [
  { value: '', label: 'All' },
  ...LANGUAGES.map((l) => ({ value: l, label: l })),
]
const YEAR_OPTIONS = ['2020', '2015', '2000'].map((y) => ({
  value: y,
  label: `${y} or later`,
}))

function Group({ title, note, children }) {
  return (
    <fieldset className="border-line border-t py-4">
      <legend className="float-left mb-2 w-full font-semibold">{title}</legend>
      <div className="clear-both">{children}</div>
      {note && <p className="text-muted mt-2 text-sm">{note}</p>}
    </fieldset>
  )
}

// A row of buttons where exactly one is chosen.
function Choice({ options, value, onChange }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map(({ value: v, label, icon: Icon }) => (
        <button
          key={v}
          type="button"
          aria-pressed={v === value}
          onClick={() => onChange(v)}
          className={cn(
            'inline-flex h-9 items-center gap-1 rounded-lg px-2.5 text-sm font-semibold transition-colors',
            v === value ? 'bg-brand text-white' : 'bg-tint text-brand hover:bg-line',
          )}
        >
          {Icon && <Icon className="fill-gold text-gold size-3.5" aria-hidden="true" />}
          {label}
        </button>
      ))}
    </div>
  )
}

function PriceFilter({ value, onSave }) {
  // Choosing the full range is the same as no price filter, so it is saved as ''.
  const [draft, setDraft] = useDraft(value, onSave)
  const range = parsePrice(draft)
  const change = ([low, high]) =>
    setDraft(low === PRICE_LIMITS[0] && high === PRICE_LIMITS[1] ? '' : `${low}-${high}`)

  return (
    <>
      <p className="mb-1 flex justify-between text-sm font-medium">
        <span>{formatBDT(range[0])}</span>
        <span>{formatBDT(range[1])}</span>
      </p>
      <RangeSlider
        label="price"
        limits={PRICE_LIMITS}
        step={PRICE_STEP}
        value={range}
        onChange={change}
        format={formatBDT}
      />
    </>
  )
}

// Search and filter panel for the object returned by useBookFilters().
//   const bf = useBookFilters()
//   <BookFilters {...bf} />
// On small screens only the search box shows, and a button opens the rest.
export default function BookFilters({ filters, setFilter, reset, activeCount }) {
  const [open, setOpen] = useState(false)
  const [text, setText] = useDraft(filters.query, (v) => setFilter('query', v))
  const selected = parseCategories(filters.category)

  const toggleCategory = (id) =>
    setFilter(
      'category',
      (selected.includes(id) ? selected.filter((c) => c !== id) : [...selected, id]).join(
        ',',
      ),
    )

  return (
    <div>
      <form role="search" onSubmit={(e) => e.preventDefault()}>
        <Input
          icon={Search}
          id="catalog-search"
          type="search"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Title, author or ISBN"
          aria-label="Search books"
          className="rounded-lg text-base"
        />
      </form>

      <Button
        variant="outline"
        fullWidth
        icon={SlidersHorizontal}
        aria-expanded={open}
        aria-controls="book-filters"
        onClick={() => setOpen(!open)}
        className="mt-3 rounded-lg lg:hidden"
      >
        {open ? 'Hide filters' : 'Filters'}
        {activeCount > 0 && ` (${activeCount})`}
      </Button>

      <div id="book-filters" className={cn('mt-4 lg:block', !open && 'hidden')}>
        <Group title="Format">
          <Choice
            options={FORMATS}
            value={filters.format}
            onChange={(v) => setFilter('format', v)}
          />
          <Checkbox
            label="Only copies on the shelf now"
            checked={filters.availableOnly}
            onChange={(e) => setFilter('availableOnly', e.target.checked)}
            className="mt-3 min-h-8"
          />
        </Group>

        <Group title="Subject">
          <ul>
            {CATEGORIES.map((c) => (
              <li key={c.id} className="flex items-center justify-between gap-3">
                <Checkbox
                  label={c.name}
                  checked={selected.includes(c.id)}
                  onChange={() => toggleCategory(c.id)}
                  className="min-h-8 flex-1"
                />
                <span className="text-muted text-sm">{countBooksInCategory(c.id)}</span>
              </li>
            ))}
          </ul>
        </Group>

        <Group
          title="Book price"
          note="The price of the book itself, not a borrowing fee."
        >
          <PriceFilter value={filters.price} onSave={(v) => setFilter('price', v)} />
        </Group>

        <Group title="Reader rating">
          <Choice
            options={RATINGS}
            value={filters.rating}
            onChange={(v) => setFilter('rating', v)}
          />
        </Group>

        <Group title="Language">
          <Choice
            options={LANGUAGE_OPTIONS}
            value={filters.language}
            onChange={(v) => setFilter('language', v)}
          />
        </Group>

        <Group title="Published">
          <Select
            aria-label="Published"
            options={YEAR_OPTIONS}
            placeholder="Any year"
            value={filters.year}
            onChange={(e) => setFilter('year', e.target.value)}
            className="rounded-lg"
          />
        </Group>

        {activeCount > 0 && (
          <Button variant="outline" fullWidth onClick={reset} className="rounded-lg">
            Clear all filters
          </Button>
        )}
      </div>
    </div>
  )
}
