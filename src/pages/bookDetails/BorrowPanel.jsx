import { BookCheck, BookmarkPlus, Tablet } from 'lucide-react'
import { Button, CopyButton } from '@/components/ui'
import { BookPreview } from '@/components/book'
import { ROUTES } from '@/config/routes'
import { cn } from '@/utils/cn'
import { isAvailable } from '@/utils/books'
import { pluralize } from '@/utils/format'
import { getDueDate, isClosedDay, longDate, ruleValue } from '@/utils/loan'

// One small spine per copy: filled = on the shelf, dashed = somebody has it.
function CopiesOnShelf({ book }) {
  return (
    <div className="border-ink flex h-14 items-end gap-1.5 border-b-4" aria-hidden="true">
      {Array.from({ length: book.totalCopies }, (_, i) => (
        <span
          key={i}
          className={cn(
            'h-11 w-5 rounded-t-xs',
            i >= book.availableCopies &&
              'border-muted/60 border border-b-0 border-dashed',
          )}
          style={
            i < book.availableCopies ? { backgroundColor: book.coverFrom } : undefined
          }
        />
      ))}
    </div>
  )
}

// White card with everything needed to decide: copies, due date and the action buttons.
export default function BorrowPanel({ book }) {
  const available = isAvailable(book)
  const due = getDueDate()

  return (
    <aside
      aria-label="Borrow this book"
      className="text-ink self-start rounded-lg bg-white p-6 sm:col-span-2 lg:col-span-1"
    >
      <CopiesOnShelf book={book} />
      <p
        className={cn(
          'font-display mt-4 text-2xl leading-tight font-bold',
          available ? 'text-success' : 'text-danger',
        )}
      >
        {available
          ? `${book.availableCopies} of ${book.totalCopies} on the shelf`
          : `All ${pluralize(book.totalCopies, 'copy', 'copies')} borrowed`}
      </p>
      <p className="mt-2">
        {available ? (
          <>
            Borrow it today and bring it back by <strong>{longDate(due)}</strong>.
            {isClosedDay(due) &&
              ' The library is closed that day, so come a day earlier.'}
          </>
        ) : (
          <>
            Join the waiting list. When a copy comes back, we hold it for you for{' '}
            <strong>{ruleValue('hold')}</strong>.
          </>
        )}
      </p>

      {/* Guests can preview an e-book, but borrowing asks them to log in. */}
      <div className="mt-5 grid gap-2.5">
        {available ? (
          <Button to={ROUTES.login} size="lg" icon={BookCheck} className="rounded-lg">
            Borrow this book
          </Button>
        ) : (
          <Button
            to={ROUTES.login}
            size="lg"
            variant="gold"
            icon={BookmarkPlus}
            className="rounded-lg"
          >
            Join the waiting list
          </Button>
        )}
        {book.hasEbook && (
          <BookPreview book={book}>
            {(open) => (
              <Button
                size="lg"
                variant="outline"
                icon={Tablet}
                className="rounded-lg"
                onClick={open}
              >
                Read free preview
              </Button>
            )}
          </BookPreview>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="text-muted text-sm">Borrowing needs a login.</p>
        <CopyButton text={window.location.href} label="Copy link" className="h-9" />
      </div>
    </aside>
  )
}
