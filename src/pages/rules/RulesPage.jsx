import { PagePlaceholder } from '@/components/common'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export default function RulesPage() {
  useDocumentTitle('Library Rules')
  return (
    <PagePlaceholder
      title="Library Rules"
      description="Borrowing limits, fines and reservations"
      todo={['RuleCard grid from data/rules.js', 'Fine calculator is optional']}
    />
  )
}
