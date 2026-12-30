import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Button, Container, Section } from '@/components/ui'
import { ROUTES } from '@/config/routes'
import { SITE } from '@/config/site'
import { BOOKS } from '@/data/books'
import { CATEGORIES } from '@/data/categories'
import { FEATURES } from '@/data/features'
import { LIBRARY_RULES } from '@/data/rules'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { getEbooks } from '@/utils/books'
import Bookshelf from './Bookshelf'
import DueDatePlanner from './DueDatePlanner'
import HeroSearch from './HeroSearch'
import NewArrivals from './NewArrivals'
import OpenStatus from './OpenStatus'
import ReaderPicks from './ReaderPicks'
import SectionTitle from './SectionTitle'
import SubjectIndex from './SubjectIndex'

const POPULAR_SEARCHES = ['Clean Code', 'Algorithms', 'Database']

// The planner already shows the loan period and the fine, so list only the other rules.
const OTHER_RULES = LIBRARY_RULES.filter((r) => !['period', 'fine'].includes(r.id))

export default function HomePage() {
  useDocumentTitle('Home')

  return (
    <>
      <section className="bg-brand text-white">
        <Container className="grid grid-cols-1 items-end gap-8 pt-8 pb-4 sm:pt-10 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-16">
          <div>
            <h1 className="font-display max-w-3xl text-4xl leading-[1.08] font-bold tracking-tight text-balance sm:text-6xl">
              Find the book before you walk to the library
            </h1>
            <div className="mt-7">
              <HeroSearch />
            </div>
            <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-white/75">
              Popular:
              {POPULAR_SEARCHES.map((term) => (
                <Link
                  key={term}
                  to={`${ROUTES.catalog}?q=${encodeURIComponent(term)}`}
                  className="hover:text-gold focus-visible:outline-gold text-white underline decoration-white/40 underline-offset-4"
                >
                  {term}
                </Link>
              ))}
            </p>
          </div>
          <div className="border-t border-white/25 pt-5 lg:mb-1">
            <OpenStatus />
            <p className="mt-2 text-white/75">{SITE.address}</p>
            <p className="mt-4 text-white/75">
              {BOOKS.length} titles in {CATEGORIES.length} subjects, {getEbooks().length}{' '}
              of them readable online.
            </p>
          </div>
        </Container>
        <Bookshelf />
      </section>

      <Section className="bg-white">
        <SectionTitle
          title="Browse by subject"
          link={{ label: 'All categories', to: ROUTES.categories }}
        />
        <SubjectIndex />
      </Section>

      <Section className="bg-white pt-0 sm:pt-0">
        <SectionTitle
          title="New on the shelf"
          link={{ label: 'All new arrivals', to: ROUTES.newArrivals }}
        />
        <NewArrivals />
      </Section>

      <Section className="bg-tint">
        <SectionTitle
          title="What readers rate highest"
          link={{ label: 'Full catalog', to: ROUTES.catalog }}
        />
        <ReaderPicks />
      </Section>

      <Section tone="dark">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="font-display text-3xl leading-tight font-bold tracking-tight text-balance sm:text-[2.75rem]">
              Know your due date before you borrow
            </h2>
            <dl className="mt-8">
              {OTHER_RULES.map((rule) => (
                <div
                  key={rule.id}
                  className="flex items-baseline justify-between gap-6 border-t border-white/20 py-3.5"
                >
                  <dt>
                    <span className="font-semibold">{rule.title}</span>
                    <span className="block text-sm text-white/75">{rule.note}</span>
                  </dt>
                  <dd className="font-display text-gold shrink-0 text-2xl font-bold">
                    {rule.value}
                  </dd>
                </div>
              ))}
            </dl>
            <Link
              to={ROUTES.rules}
              className="decoration-gold focus-visible:outline-gold mt-5 inline-flex items-center gap-2 py-2 font-semibold underline decoration-2 underline-offset-8"
            >
              Read all the rules
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <DueDatePlanner />
        </div>
      </Section>

      <Section className="bg-gold">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <div>
            <h2 className="font-display text-4xl leading-[1.08] font-bold tracking-tight text-balance sm:text-5xl">
              Browse freely. Sign up when you want to borrow.
            </h2>
            <p className="mt-5 text-lg">
              Anyone can search the catalog. A free account lets you borrow, reserve and
              read e-books.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to={ROUTES.register} size="lg" className="rounded-lg">
                Create account
              </Button>
              <Button
                to={ROUTES.login}
                variant="outline"
                size="lg"
                className="border-ink hover:bg-ink rounded-lg bg-transparent hover:text-white"
              >
                Log in
              </Button>
            </div>
          </div>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {FEATURES.map((f) => (
              <li key={f.id} className="border-ink/30 border-t py-5">
                <h3 className="text-lg font-bold">{f.title}</h3>
                <p className="mt-1">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  )
}
