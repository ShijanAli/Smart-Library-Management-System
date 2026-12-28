import { useId, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { bookPath, ROUTES } from '@/config/routes'
import { BOOKS } from '@/data/books'
import { cn } from '@/utils/cn'
import { filterBooks, isAvailable } from '@/utils/books'

const MAX_SUGGESTIONS = 4

// Search box that suggests matching books while you type.
// Up / Down picks a suggestion, Enter opens it, Escape closes the list.
export default function HeroSearch() {
  const navigate = useNavigate()
  const listId = useId()
  const [text, setText] = useState('')
  const [open, setOpen] = useState(false)
  const [picked, setPicked] = useState(-1)

  const query = text.trim()
  const matches = query
    ? filterBooks(BOOKS, { query, sort: 'rating' }).slice(0, MAX_SUGGESTIONS)
    : []
  const showList = open && query !== ''

  const submit = (e) => {
    e.preventDefault()
    if (showList && matches[picked]) navigate(bookPath(matches[picked].id))
    else
      navigate(
        query ? `${ROUTES.catalog}?q=${encodeURIComponent(query)}` : ROUTES.catalog,
      )
  }

  const onKeyDown = (e) => {
    if (e.key === 'Escape') setOpen(false)
    if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && matches.length > 0) {
      e.preventDefault()
      setOpen(true)
      const step = e.key === 'ArrowDown' ? 1 : -1
      setPicked((i) =>
        i < 0 && step < 0
          ? matches.length - 1
          : (i + step + matches.length) % matches.length,
      )
    }
  }

  return (
    <form role="search" onSubmit={submit} className="relative z-20 w-full max-w-xl">
      <div className="text-ink focus-within:outline-gold flex h-14 items-center rounded-lg bg-white pl-4 outline-offset-3 focus-within:outline-2">
        <Search className="text-muted size-5 shrink-0" aria-hidden="true" />
        <input
          id="home-search"
          value={text}
          onChange={(e) => {
            setText(e.target.value)
            setPicked(-1)
            setOpen(true)
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          onKeyDown={onKeyDown}
          placeholder="Title, author or ISBN"
          autoComplete="off"
          role="combobox"
          aria-label="Search books"
          aria-expanded={showList}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={
            showList && picked >= 0 ? `${listId}-${picked}` : undefined
          }
          className="placeholder:text-muted h-full min-w-0 flex-1 bg-transparent px-3 text-base outline-none"
        />
        <button
          type="submit"
          className="bg-gold hover:bg-gold/85 focus-visible:outline-brand mr-1.5 h-11 rounded-md px-5 font-semibold transition-colors"
        >
          Search
        </button>
      </div>

      {showList && (
        <div className="text-ink shadow-lift absolute inset-x-0 top-full mt-2 overflow-hidden rounded-lg bg-white">
          <ul id={listId} role="listbox" aria-label="Matching books">
            {matches.map((book, i) => (
              <li
                key={book.id}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={i === picked}
                // Keeps the focus in the input, so the list is still open when the click lands.
                onMouseDown={(e) => e.preventDefault()}
                // Not onMouseEnter: that also fires when the list opens under a mouse that is not moving.
                onMouseMove={() => setPicked(i)}
                onClick={() => navigate(bookPath(book.id))}
                className={cn(
                  'flex cursor-pointer items-center gap-3 px-4 py-2.5',
                  i === picked && 'bg-tint',
                )}
              >
                <span
                  className="h-10 w-2 shrink-0 rounded-xs"
                  style={{ backgroundColor: book.coverFrom }}
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold">{book.title}</span>
                  <span className="text-muted block truncate text-sm">{book.author}</span>
                </span>
                <span
                  className={cn(
                    'shrink-0 text-sm font-medium',
                    isAvailable(book) ? 'text-success' : 'text-danger',
                  )}
                >
                  {isAvailable(book)
                    ? `${book.availableCopies} on shelf`
                    : 'All borrowed'}
                </span>
              </li>
            ))}
          </ul>
          {matches.length === 0 && (
            <p className="text-muted px-4 py-4">No book matches “{query}”.</p>
          )}
        </div>
      )}
    </form>
  )
}
