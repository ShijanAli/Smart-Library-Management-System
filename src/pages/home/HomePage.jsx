import { PagePlaceholder } from '@/components/common'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export default function HomePage() {
  useDocumentTitle('Home')
  return (
    <PagePlaceholder
      title="Home"
      description="Welcome to Smart Library"
      todo={[
        'Hero with search bar',
        'Browse by category',
        'New arrivals and top rated books',
        'Features, rules summary and stats',
        'CtaBanner at the bottom',
      ]}
    />
  )
}
