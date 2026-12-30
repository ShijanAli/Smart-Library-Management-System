import { ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { BookGrid } from '@/components/book'
import {
  CategoryCard,
  CtaBanner,
  FeatureCard,
  RuleCard,
  SearchBar,
} from '@/components/common'
import { Button, Container, Section, SectionHeader, StatCard } from '@/components/ui'
import { ROUTES } from '@/config/routes'
import { SITE } from '@/config/site'
import { BOOKS } from '@/data/books'
import { CATEGORIES } from '@/data/categories'
import { FEATURES } from '@/data/features'
import { LIBRARY_RULES } from '@/data/rules'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { getEbooks, getNewArrivals, getTopRated } from '@/utils/books'

const POPULAR_SEARCHES = ['Clean Code', 'Algorithms', 'Database', 'Python']

const STATS = [
  { value: BOOKS.length, label: 'Books in the catalog' },
  { value: CATEGORIES.length, label: 'Subjects' },
  { value: getEbooks().length, label: 'E-books to read online' },
  { value: '14 days', label: 'Loan period' },
]

function ViewAll({ to }) {
  return (
    <Button to={to} variant="ghost" iconRight={ArrowRight}>
      View all
    </Button>
  )
}

export default function HomePage() {
  useDocumentTitle('Home')
  const navigate = useNavigate()

  // The hero search sends the visitor to the catalog with the keyword already filled in.
  const goToCatalog = (text) =>
    navigate(
      text.trim()
        ? `${ROUTES.catalog}?q=${encodeURIComponent(text.trim())}`
        : ROUTES.catalog,
    )

  return (
    <>
      <section className="bg-brand relative overflow-hidden text-white">
        <div
          className="bg-accent/50 pointer-events-none absolute -top-32 -right-20 size-96 rounded-full blur-3xl"
          aria-hidden="true"
        />
        <div
          className="bg-gold/20 pointer-events-none absolute -bottom-32 -left-20 size-80 rounded-full blur-3xl"
          aria-hidden="true"
        />
        <Container className="relative py-16 text-center sm:py-24">
          <p className="border-gold/50 text-gold inline-block rounded-full border px-3.5 py-1 text-xs font-bold tracking-widest uppercase">
            {SITE.university} Library
          </p>
          <h1 className="mx-auto mt-5 max-w-3xl text-4xl leading-tight font-extrabold tracking-tight text-balance sm:text-6xl">
            {SITE.tagline}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-white/75">
            Search the whole catalog, check live availability, reserve a title and read
            e-books from any device.
          </p>
          <div className="mx-auto mt-8 max-w-2xl">
            <SearchBar onSearch={goToCatalog} />
          </div>
          <p className="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm text-white/70">
            Popular:
            {POPULAR_SEARCHES.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => goToCatalog(term)}
                className="rounded-full border border-white/25 px-3 py-1 transition-colors hover:bg-white/10"
              >
                {term}
              </button>
            ))}
          </p>
        </Container>
      </section>

      <Container className="relative -mt-8">
        <div className="rounded-card border-line shadow-lift grid grid-cols-2 gap-6 border bg-white px-6 py-7 lg:grid-cols-4">
          {STATS.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>
      </Container>

      <Section>
        <SectionHeader
          eyebrow="Browse by subject"
          title="Find your next read"
          description="Pick a category to see every book on that shelf."
          action={<ViewAll to={ROUTES.categories} />}
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </Section>

      <Section tone="tint">
        <SectionHeader
          eyebrow="Just added"
          title="New arrivals"
          action={<ViewAll to={ROUTES.newArrivals} />}
        />
        <BookGrid books={getNewArrivals(4)} />
      </Section>

      <Section>
        <SectionHeader
          eyebrow="Reader favourites"
          title="Top rated books"
          action={<ViewAll to={ROUTES.catalog} />}
        />
        <BookGrid books={getTopRated(4)} />
      </Section>

      <Section tone="tint">
        <SectionHeader
          align="center"
          eyebrow="Why Smart Library"
          title="Everything you need, online"
          description="No more walking to the library just to find out a book is borrowed."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.id} {...feature} />
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader
          eyebrow="Know the rules"
          title="Borrowing at a glance"
          action={
            <Button to={ROUTES.rules} variant="ghost" iconRight={ArrowRight}>
              All rules
            </Button>
          }
        />
        <div className="grid gap-4 md:grid-cols-3">
          {LIBRARY_RULES.slice(0, 3).map((rule) => (
            <RuleCard key={rule.id} {...rule} />
          ))}
        </div>
      </Section>

      <CtaBanner />
    </>
  )
}
