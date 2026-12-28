import { PagePlaceholder } from '@/components/common'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export default function CategoriesPage() {
  useDocumentTitle('Categories')
  return (
    <PagePlaceholder
      title="Categories"
      description="Browse books by subject"
      todo={['Grid of CategoryCard for every category']}
    />
  )
}
