import { CtaBanner } from '@/components/common'
import { Accordion, Container, PageHeader } from '@/components/ui'
import { ROUTES } from '@/config/routes'
import { FAQS } from '@/data/faqs'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export default function FaqPage() {
  useDocumentTitle('FAQ')

  return (
    <>
      <PageHeader
        title="FAQ"
        description="Quick answers to common questions"
        breadcrumbs={[{ label: 'FAQ' }]}
      />

      <Container className="max-w-3xl py-12">
        <p className="text-muted mb-6">
          Tap a question to read the answer. Cannot find yours? Contact the library desk.
        </p>
        <Accordion items={FAQS} />
      </Container>

      <CtaBanner
        title="Still have a question?"
        text="Our library team will reply within one working day."
        primary={{ label: 'Contact us', to: ROUTES.contact }}
        secondary={{ label: 'Read the rules', to: ROUTES.rules }}
      />
    </>
  )
}
