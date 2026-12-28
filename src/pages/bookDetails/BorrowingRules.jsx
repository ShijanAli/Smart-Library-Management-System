import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { ROUTES } from '@/config/routes'
import { LIBRARY_RULES } from '@/data/rules'

// The rules that matter for this book: e-book access only when there is an e-book.
export default function BorrowingRules({ book }) {
  const rules = LIBRARY_RULES.filter((r) => r.id !== 'ebook' || book.hasEbook)

  return (
    <div>
      <h2 className="font-display text-3xl font-bold tracking-tight">If you borrow it</h2>
      <dl className="mt-6">
        {rules.map((rule) => (
          <div
            key={rule.id}
            className="border-line flex items-baseline justify-between gap-6 border-t py-3"
          >
            <dt>
              <span className="font-semibold">{rule.title}</span>
              <span className="text-muted block text-sm">{rule.note}</span>
            </dt>
            <dd className="font-display text-brand shrink-0 text-xl font-bold">
              {rule.value}
            </dd>
          </div>
        ))}
      </dl>
      <Link
        to={ROUTES.rules}
        className="text-brand decoration-gold mt-3 inline-flex items-center gap-2 py-2 font-semibold underline decoration-2 underline-offset-8"
      >
        Read all the rules
        <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </div>
  )
}
