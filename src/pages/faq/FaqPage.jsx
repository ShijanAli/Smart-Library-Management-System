import { PagePlaceholder } from '@/components/common'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export default function FaqPage() {
  useDocumentTitle('FAQ')
  return (
    <PagePlaceholder
      title="FAQ"
      description="Quick answers to common questions"
      todo={['Accordion with FAQS from data/faqs.js', 'CtaBanner at the bottom']}
    />
  )
}
