import { CategoryCard } from '@/components/common'
import { Container, PageHeader } from '@/components/ui'
import { CATEGORIES } from '@/data/categories'
import { BOOKS } from '@/data/books'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { pluralize } from '@/utils/format'

export default function CategoriesPage() {
  useDocumentTitle('Categories')

  return (
    <>
      <PageHeader
        title="Categories"
        description="Browse books by subject"
        breadcrumbs={[{ label: 'Categories' }]}
      />

      <Container className="py-12">
        <p className="text-muted mb-6">
          {pluralize(CATEGORIES.length, 'subject')} and {pluralize(BOOKS.length, 'book')}.
          Pick a card to open the catalog for that subject.
        </p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </Container>
    </>
  )
}
