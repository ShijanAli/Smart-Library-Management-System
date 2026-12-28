import { CopyButton } from '@/components/ui'
import { getCategoryById } from '@/utils/books'
import { formatBDT, formatDate } from '@/utils/format'

// 'Robert C. Martin' -> 'Martin, R. C.'
function citationName(author) {
  const names = author.split(' ')
  const last = names.pop()
  return `${last}, ${names.map((n) => `${n[0]}.`).join(' ')}`
}

export default function BookFacts({ book }) {
  const facts = [
    ['Publisher', book.publisher],
    ['Published', book.year],
    ['Pages', book.pages.toLocaleString('en-GB')],
    ['Language', book.language],
    ['Subject', getCategoryById(book.categoryId)?.name],
    [
      'Format',
      book.hasEbook ? (
        <>
          Hard copy and <span className="whitespace-nowrap">e-book</span>
        </>
      ) : (
        'Hard copy'
      ),
    ],
    ['Book price', formatBDT(book.price)],
    ['In the library since', formatDate(book.addedAt)],
  ]
  const citationStart = `${citationName(book.author)} (${book.year}). `
  const citationEnd = `. ${book.publisher}.`

  return (
    <div>
      <h2 className="font-display text-3xl font-bold tracking-tight">
        About this edition
      </h2>
      <dl className="mt-6 grid grid-cols-2 gap-x-8 sm:grid-cols-3">
        {facts.map(([label, value]) => (
          <div key={label} className="border-line border-t py-4">
            <dt className="text-muted text-sm">{label}</dt>
            <dd className="mt-0.5 font-semibold break-words">{value}</dd>
          </div>
        ))}
        <div className="border-line border-t py-4 max-sm:col-span-2">
          <dt className="text-muted text-sm">ISBN</dt>
          <dd className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-semibold tabular-nums">
            {book.isbn}
            <CopyButton text={book.isbn} />
          </dd>
        </div>
      </dl>

      <div className="bg-tint mt-6 rounded-lg p-5 sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <h3 className="font-semibold">Cite this book (APA)</h3>
          <CopyButton
            text={citationStart + book.title + citationEnd}
            className="h-9 bg-white"
          />
        </div>
        <p className="font-display mt-3 text-lg leading-relaxed">
          {citationStart}
          <cite>{book.title}</cite>
          {citationEnd}
        </p>
        <p className="text-muted mt-2 text-sm">
          Our catalog lists one author per book. Add any co-authors and the edition before
          you use it.
        </p>
      </div>
    </div>
  )
}
