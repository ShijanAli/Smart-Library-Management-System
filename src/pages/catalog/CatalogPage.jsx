import { PagePlaceholder } from '@/components/common'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export default function CatalogPage() {
  useDocumentTitle('Catalog')
  return (
    <PagePlaceholder
      title="Catalog"
      description="Search and filter every book in the library"
      todo={[
        'SearchBar + BookFilters + BookGrid',
        'Use the useBookFilters() and usePagination() hooks',
        'Show the result count',
      ]}
    />
  )
}
