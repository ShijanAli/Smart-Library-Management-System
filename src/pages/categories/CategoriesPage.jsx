import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { CategoryCard } from '@/components/common'
import { Container, PageHeader } from '@/components/ui'
import { ROUTES } from '@/config/routes'
import { CATEGORIES } from '@/data/categories'
import { BOOKS } from '@/data/books'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { getEbooks, isAvailable } from '@/utils/books'

const STATS = [
  { label: 'Subjects', value: CATEGORIES.length },
  { label: 'Titles', value: BOOKS.length },
  { label: 'Available now', value: BOOKS.filter(isAvailable).length },
  { label: 'E-books', value: getEbooks().length },
]

export default function CategoriesPage() {
  useDocumentTitle('Categories')

  return (
    <>
      <PageHeader
        title="Browse the shelves"
        description="Choose a subject to see every book we hold in it."
        breadcrumbs={[{ label: 'Categories' }]}
        stats={STATS}
      />

      <Container className="py-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>

        <div className="border-ink mt-12 flex flex-wrap items-center justify-between gap-4 border-t-2 pt-6">
          <p className="font-display text-xl font-semibold">
            Not sure which subject it is?
          </p>
          <Link
            to={ROUTES.catalog}
            className="group text-brand decoration-gold inline-flex items-center gap-2 py-2 font-semibold underline decoration-2 underline-offset-8"
          >
            Search the whole catalog
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </Link>
        </div>
      </Container>
    </>
  )
}
