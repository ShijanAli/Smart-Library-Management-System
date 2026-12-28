import { PagePlaceholder } from '@/components/common'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export default function NewArrivalsPage() {
  useDocumentTitle('New Arrivals')
  return (
    <PagePlaceholder
      title="New Arrivals"
      description="The newest books added to our shelves"
      todo={['Use getNewArrivals() with BookGrid', 'Show the date each book was added']}
    />
  )
}
