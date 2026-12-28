import { PagePlaceholder } from '@/components/common'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export default function EbooksPage() {
  useDocumentTitle('E-Books')
  return (
    <PagePlaceholder
      title="E-Books"
      description="Read online for 7 days"
      todo={[
        'useBookFilters({ base: { ebookOnly: true } })',
        'Explain the 7-day access rule',
      ]}
    />
  )
}
