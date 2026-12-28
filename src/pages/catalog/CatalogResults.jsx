import { useRef } from 'react'
import { BookTile } from '@/components/book'
import { Button, EmptyState, Pagination } from '@/components/ui'
import { useListMotion } from '@/hooks/useListMotion'
import { usePagination } from '@/hooks/usePagination'

const PAGE_SIZE = 18 // three full rows of six

// One page of results. `searchKey` is different for every search, so a new one starts at page 1.
export default function CatalogResults({ books, list, onReset, searchKey }) {
  const topRef = useRef(null)
  const { pageItems, page, setPage, totalPages } = usePagination(
    books,
    PAGE_SIZE,
    searchKey,
  )
  const listRef = useListMotion(list ? 'list' : 'grid')

  if (books.length === 0) {
    return (
      <div className="transition-opacity duration-500 starting:opacity-0">
        <EmptyState
          title="No book fits all of these filters"
          description="Remove a filter above, or start again with the full catalog."
          action={<Button onClick={onReset}>Show all books</Button>}
        />
      </div>
    )
  }

  const goToPage = (next) => {
    setPage(next)
    topRef.current.scrollIntoView()
  }

  return (
    <div ref={topRef} className="scroll-mt-24">
      <ul
        ref={listRef}
        className={
          list
            ? 'divide-line -mt-3 divide-y'
            : 'grid grid-cols-2 gap-x-4 gap-y-6 min-[30rem]:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 xl:gap-x-5'
        }
      >
        {pageItems.map((book) => (
          <li key={book.id} data-motion-id={book.id}>
            <BookTile book={book} list={list} />
          </li>
        ))}
      </ul>
      <Pagination page={page} totalPages={totalPages} onChange={goToPage} />
    </div>
  )
}
