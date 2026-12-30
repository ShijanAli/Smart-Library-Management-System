import { Link } from 'react-router-dom'
import { ArrowDown, Star } from 'lucide-react'
import { BookCover, BookPreview } from '@/components/book'
import { Breadcrumbs, Container } from '@/components/ui'
import { catalogByCategoryPath, ROUTES } from '@/config/routes'
import { getCategoryById } from '@/utils/books'
import BorrowPanel from './BorrowPanel'

// Top of the page, colored with a darker shade of the book's own cover color.
export default function BookHero({ book }) {
  const category = getCategoryById(book.categoryId)

  return (
    <section
      className="text-white"
      style={{
        backgroundColor: `color-mix(in oklab, ${book.coverFrom} 55%, var(--color-ink))`,
      }}
    >
      <Container className="pt-6 pb-10 sm:pb-14">
        <Breadcrumbs
          light
          items={[
            { label: 'Catalog', to: ROUTES.catalog },
            ...(category
              ? [{ label: category.name, to: catalogByCategoryPath(category.id) }]
              : []),
            { label: book.title },
          ]}
        />

        <div className="mt-7 grid grid-cols-1 gap-x-10 gap-y-9 sm:grid-cols-[13rem_minmax(0,1fr)] lg:grid-cols-[15rem_minmax(0,1fr)_21rem] xl:grid-cols-[17rem_minmax(0,1fr)_22rem] xl:gap-x-12">
          <div className="relative w-44 self-start sm:w-full">
            {/* The edge of the pages, seen from the side */}
            <div
              className="bg-line absolute inset-y-1.5 -right-2 w-4 rounded-r-xs"
              aria-hidden="true"
            />
            <BookCover book={book} className="shadow-lift" />
            {book.hasEbook && (
              <BookPreview book={book}>
                {(open) => (
                  // Covers the whole book, so clicking the cover opens the preview too.
                  <button
                    type="button"
                    lang="bn"
                    onClick={open}
                    className="focus-visible:outline-gold absolute inset-0 flex cursor-pointer items-start justify-end"
                  >
                    <span className="bg-gold text-ink shadow-lift -mt-3 -mr-3 flex items-center gap-1 rounded-full px-3.5 py-1.5 text-sm font-bold">
                      একটু পড়ে দেখুন
                      <ArrowDown className="size-4" aria-hidden="true" />
                    </span>
                  </button>
                )}
              </BookPreview>
            )}
          </div>

          <div>
            <h1 className="font-display text-4xl leading-[1.08] font-bold tracking-tight text-balance xl:text-5xl">
              {book.title}
            </h1>
            <p className="mt-3 text-lg text-white/85">
              by{' '}
              <Link
                to={`${ROUTES.catalog}?q=${encodeURIComponent(book.author)}`}
                className="hover:text-gold focus-visible:outline-gold font-semibold text-white underline decoration-white/40 underline-offset-4"
              >
                {book.author}
              </Link>
            </p>
            <p className="mt-5 flex flex-wrap items-center gap-x-2">
              <Star className="fill-gold text-gold size-5" aria-hidden="true" />
              <strong className="font-display text-2xl">{book.rating.toFixed(1)}</strong>
              <span className="text-white/80">
                out of 5, from {book.ratingCount} readers
              </span>
            </p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">
              {book.description}
            </p>
          </div>

          <BorrowPanel book={book} />
        </div>
      </Container>
    </section>
  )
}
