import { PagePlaceholder } from '@/components/common'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export default function ContactPage() {
  useDocumentTitle('Contact Us')
  return (
    <PagePlaceholder
      title="Contact Us"
      description="We are happy to help"
      todo={[
        'Contact form with FormField, Input and Textarea',
        'Address, phone, email and opening hours from config/site.js',
      ]}
    />
  )
}
