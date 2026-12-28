import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { BookCover } from '@/components/book'
import { Button } from '@/components/ui'
import { bookPath } from '@/config/routes'
import { BOOKS } from '@/data/books'
import { cn } from '@/utils/cn'
import { isAvailable } from '@/utils/books'
import { pluralize } from '@/utils/format'

const FIRST_OPEN = 'padma-nadir-majhi'
const HEIGHTS = ['h-[92%]', 'h-full', 'h-[96%]', 'h-[86%]', 'h-[94%]']

// A longer book gets a thicker spine.
const spineWidth = (book) => 52 + Math.round(book.pages / 38)

// The whole catalog as a real shelf. Click a spine and the book turns to show its cover;
// the label on the shelf edge then describes that book.
export default function Bookshelf() {
  const [openId, setOpenId] = useState(FIRST_OPEN)
  const book = BOOKS.find((b) => b.id === openId) ?? BOOKS[0]
  const shelfRef = useRef(null)
  const openRef = useRef(null)

  // On small screens the shelf scrolls sideways, so bring the open book to the middle.
  // The wait lets the 300ms opening animation finish first.
  useEffect(() => {
    const timer = setTimeout(() => {
      const shelf = shelfRef.current
      const item = openRef.current
      const move =
        item.getBoundingClientRect().left +
        item.offsetWidth / 2 -
        shelf.getBoundingClientRect().left -
        shelf.clientWidth / 2
      shelf.scrollTo({ left: shelf.scrollLeft + move })
    }, 320)
    return () => clearTimeout(timer)
  }, [openId])

  return (
    <div>
      <div
        ref={shelfRef}
        className="mx-auto max-w-7xl overflow-x-auto overflow-y-hidden px-4 pt-5 motion-safe:scroll-smooth sm:px-6 lg:px-8"
      >
        <ul
          className="flex h-60 w-max items-end gap-1 sm:h-72 xl:w-full"
          aria-label="Books on the shelf"
        >
          {BOOKS.map((b, i) => {
            const open = b.id === book.id
            return (
              <li
                key={b.id}
                ref={open ? openRef : undefined}
                className={cn('shrink-0', HEIGHTS[i % HEIGHTS.length], open && 'h-full')}
              >
                <button
                  type="button"
                  aria-pressed={open}
                  aria-label={`${b.title} by ${b.author}`}
                  onClick={() => setOpenId(b.id)}
                  style={{
                    '--spine': `${spineWidth(b)}px`,
                    backgroundColor: b.coverFrom,
                  }}
                  className={cn(
                    'focus-visible:outline-gold relative block h-full overflow-hidden rounded-t-xs text-white',
                    'transition-[width,translate] duration-300 ease-out motion-reduce:transition-none',
                    open
                      ? 'mx-2 w-45 sm:w-54'
                      : 'w-(--spine) cursor-pointer hover:-translate-y-3',
                  )}
                >
                  {open ? (
                    <BookCover book={b} className="h-full w-45 rounded-b-none sm:w-54" />
                  ) : (
                    <>
                      <span
                        className="absolute inset-x-0 top-4 h-1.5"
                        style={{ backgroundColor: b.coverTo }}
                      />
                      <span
                        className="absolute inset-x-0 bottom-4 h-1.5"
                        style={{ backgroundColor: b.coverTo }}
                      />
                      {/* Light on the left edge and shade on the right make the spine look round. */}
                      <span className="absolute inset-0 bg-linear-to-r from-white/15 via-transparent via-35% to-black/30" />
                      <span className="font-display absolute inset-x-0 inset-y-8 flex items-center justify-center text-sm font-semibold [writing-mode:vertical-rl]">
                        <span className="max-h-full text-center leading-tight text-balance">
                          {b.title}
                        </span>
                      </span>
                    </>
                  )}
                </button>
              </li>
            )
          })}
          {/* Bookend that holds the row up */}
          <li
            aria-hidden="true"
            className="relative ml-1 hidden h-36 w-24 shrink-0 xl:block"
          >
            <span className="bg-gold absolute inset-y-0 left-0 w-2 rounded-t-xs" />
            <span className="bg-gold absolute inset-x-0 bottom-0 h-2" />
          </li>
        </ul>
      </div>

      <div className="bg-gold text-ink relative">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-4 py-4 sm:px-6 lg:px-8">
          <div className="min-w-0" aria-live="polite">
            <p className="font-display text-xl leading-snug font-bold">{book.title}</p>
            <p className="text-sm font-medium">
              {book.author}, {book.year}
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              {isAvailable(book)
                ? `${pluralize(book.availableCopies, 'copy', 'copies')} on the shelf`
                : 'All copies borrowed'}
              {book.hasEbook && ', also an e-book'}
            </p>
          </div>
          <Button to={bookPath(book.id)} iconRight={ArrowRight} className="rounded-lg">
            Open this book
          </Button>
        </div>
      </div>
    </div>
  )
}
