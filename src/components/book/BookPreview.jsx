import { useEffect, useRef, useState } from 'react'
import { Lock, X } from 'lucide-react'
import { Button } from '@/components/ui'
import { ROUTES } from '@/config/routes'
import { SAMPLE_PAGES } from '@/data/ebookSample'
import BookCover from './BookCover'

// One sheet of paper inside the viewer.
function Sheet({ children }) {
  return (
    <div className="mx-auto flex min-h-[44rem] w-full max-w-[34rem] shrink-0 flex-col bg-white px-7 py-10 shadow-md sm:px-12">
      {children}
    </div>
  )
}

// Popup with the first pages of an e-book, read by scrolling.
function PreviewDialog({ book, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    ref.current.showModal()
    // The page behind must not scroll while the popup is open.
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  const close = () => ref.current.close()

  return (
    <dialog
      ref={ref}
      aria-label={`Preview of ${book.title}`}
      onClose={onClose}
      // A click on the dark area around the popup lands on the dialog itself.
      onClick={(e) => e.target === e.currentTarget && close()}
      className="text-ink backdrop:bg-ink/70 m-auto h-[92dvh] max-h-none w-[min(68rem,95vw)] max-w-none overflow-hidden rounded-xl bg-white text-left open:flex open:flex-col lg:open:flex-row"
    >
      <div className="flex min-h-0 flex-1 flex-col">
        <div className="border-line flex items-center justify-between gap-4 border-b py-2.5 pr-3 pl-5">
          <p className="truncate font-semibold">{book.title}</p>
          <Button variant="ghost" size="sm" icon={X} onClick={close}>
            Close
          </Button>
        </div>

        <div
          tabIndex={0}
          className="bg-tint flex flex-1 flex-col gap-5 overflow-y-auto p-4 sm:p-6"
        >
          <Sheet>
            <BookCover book={book} className="m-auto w-full max-w-80" />
          </Sheet>
          {SAMPLE_PAGES.map((page, i) => (
            <Sheet key={page.heading}>
              <p className="border-line text-muted border-b pb-2 text-center text-xs">
                {book.title}
              </p>
              <h3 className="font-display mt-8 text-2xl font-semibold">{page.heading}</h3>
              {page.paragraphs.map((text) => (
                <p
                  key={text}
                  className="font-display mt-4 text-justify leading-8 hyphens-auto"
                >
                  {text}
                </p>
              ))}
              <p className="text-muted mt-auto pt-8 text-center text-sm">{i + 1}</p>
            </Sheet>
          ))}
          <div className="mx-auto w-full max-w-[34rem] shrink-0 bg-white px-6 py-12 text-center shadow-md">
            <Lock className="text-accent mx-auto size-8" aria-hidden="true" />
            <p className="font-display mt-3 text-2xl font-bold">
              Your free preview ends here
            </p>
            <p className="text-muted mt-2">
              Log in to keep reading this e-book for 7 days.
            </p>
            <Button to={ROUTES.login} className="mt-5">
              Log in to continue
            </Button>
          </div>
        </div>
      </div>

      <aside className="border-line shrink-0 border-t p-4 lg:w-72 lg:border-t-0 lg:border-l lg:p-6">
        <div className="hidden gap-4 lg:flex">
          <BookCover book={book} className="w-20 shrink-0 self-start" />
          <div>
            <p className="leading-snug font-semibold">{book.title}</p>
            <p className="text-muted mt-1 text-sm">{book.author}</p>
          </div>
        </div>
        <p className="text-muted text-sm lg:mt-6">
          Free preview: the first {SAMPLE_PAGES.length} pages. This demo shows sample
          text, not the real book.
        </p>
        <Button to={ROUTES.login} fullWidth className="mt-3">
          Read the full e-book
        </Button>
      </aside>
    </dialog>
  )
}

// Gives its child a function that opens the preview:
//   <BookPreview book={book}>{(open) => <Button onClick={open}>Preview</Button>}</BookPreview>
export default function BookPreview({ book, children }) {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <>
      {children(() => setIsOpen(true))}
      {isOpen && <PreviewDialog book={book} onClose={() => setIsOpen(false)} />}
    </>
  )
}
