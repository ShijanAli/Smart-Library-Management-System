import { Clock, Mail, Phone } from 'lucide-react'
import { Accordion, Button, Container, PageHeader } from '@/components/ui'
import { ROUTES } from '@/config/routes'
import { SITE } from '@/config/site'
import { FAQS } from '@/data/faqs'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

const DESK = [
  { icon: Clock, text: SITE.hours },
  { icon: Phone, text: SITE.phone },
  { icon: Mail, text: SITE.email },
]

export default function FaqPage() {
  useDocumentTitle('FAQ')

  return (
    <>
      <PageHeader
        title="Questions, answered"
        description="Borrowing, reservations, e-books and fines."
        breadcrumbs={[{ label: 'FAQ' }]}
      />

      <Container className="grid items-start gap-10 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <Accordion items={FAQS} />

        <aside className="border-ink border-t-2 pt-5 lg:sticky lg:top-24">
          <h2 className="font-display text-2xl font-bold">Still have a question?</h2>
          <p className="text-muted mt-2">
            Our library team will reply within one working day.
          </p>
          <ul className="mt-5 space-y-3 text-sm">
            {DESK.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3">
                <Icon className="text-accent size-4 shrink-0" aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button to={ROUTES.contact}>Contact us</Button>
            <Button to={ROUTES.rules} variant="outline">
              Read the rules
            </Button>
          </div>
        </aside>
      </Container>
    </>
  )
}
