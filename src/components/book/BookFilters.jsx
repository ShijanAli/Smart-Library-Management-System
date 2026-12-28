import { Button, Card, Checkbox, FormField, Select } from '@/components/ui'
import { CATEGORIES } from '@/data/categories'
import { SORT_OPTIONS } from '@/utils/books'

const CATEGORY_OPTIONS = CATEGORIES.map((c) => ({ value: c.id, label: c.name }))

// Filter panel for the object returned by useBookFilters().
//   const bf = useBookFilters()
//   <BookFilters {...bf} />
export default function BookFilters({ filters, setFilter, reset, activeCount }) {
  return (
    <Card className="space-y-5">
      <FormField label="Category">
        {(p) => (
          <Select
            {...p}
            options={CATEGORY_OPTIONS}
            placeholder="All categories"
            value={filters.category}
            onChange={(e) => setFilter('category', e.target.value)}
          />
        )}
      </FormField>
      <FormField label="Sort by">
        {(p) => (
          <Select
            {...p}
            options={SORT_OPTIONS}
            value={filters.sort}
            onChange={(e) => setFilter('sort', e.target.value)}
          />
        )}
      </FormField>
      <Checkbox
        label="Available now"
        checked={filters.availableOnly}
        onChange={(e) => setFilter('availableOnly', e.target.checked)}
      />
      {activeCount > 0 && (
        <Button variant="ghost" size="sm" fullWidth onClick={reset}>
          Clear filters ({activeCount})
        </Button>
      )}
    </Card>
  )
}
