import { Calculator } from 'lucide-react'
import { useState } from 'react'
import { RuleCard } from '@/components/common'
import {
  Card,
  Container,
  FormField,
  Input,
  PageHeader,
  SectionHeader,
} from '@/components/ui'
import { FINE_RATE_BDT, LIBRARY_RULES } from '@/data/rules'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { formatBDT } from '@/utils/format'

const GOOD_TO_KNOW = [
  'You cannot borrow a new book while you have an unpaid fine.',
  'Reservations are first come, first served.',
  'Guests can search and view books. Log in to borrow, reserve or read e-books.',
  'A reserved copy is held for you for 48 hours after it is returned.',
]

export default function RulesPage() {
  useDocumentTitle('Library Rules')
  const [days, setDays] = useState('3')
  const lateDays = Math.max(0, Number(days) || 0)

  return (
    <>
      <PageHeader
        title="Library Rules"
        description="Borrowing limits, fines and reservations"
        breadcrumbs={[{ label: 'Library Rules' }]}
      />

      <Container className="space-y-14 py-12">
        <section>
          <SectionHeader eyebrow="The numbers" title="Borrowing rules" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {LIBRARY_RULES.map((rule) => (
              <RuleCard key={rule.id} {...rule} />
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <Card>
            <h2 className="text-xl font-bold">Good to know</h2>
            <ul className="text-muted mt-4 list-disc space-y-2.5 pl-5">
              {GOOD_TO_KNOW.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Card>

          <Card>
            <h2 className="flex items-center gap-2 text-xl font-bold">
              <Calculator className="text-accent size-5" aria-hidden="true" />
              Fine calculator
            </h2>
            <p className="text-muted mt-1">
              The fine is {formatBDT(FINE_RATE_BDT)} per day for each book.
            </p>
            <FormField label="Days late" className="mt-5">
              {(p) => (
                <Input
                  {...p}
                  type="number"
                  min="0"
                  value={days}
                  onChange={(e) => setDays(e.target.value)}
                />
              )}
            </FormField>
            <div className="bg-tint mt-5 rounded-xl p-5 text-center">
              <p className="text-muted text-sm">Your fine</p>
              <p className="text-brand text-3xl font-bold">
                {formatBDT(lateDays * FINE_RATE_BDT)}
              </p>
            </div>
          </Card>
        </section>
      </Container>
    </>
  )
}
