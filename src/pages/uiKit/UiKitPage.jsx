import { Mail, Search } from 'lucide-react'
import { useState } from 'react'
import { CategoryCard, FeatureCard, RuleCard, SearchBar } from '@/components/common'
import { BookGrid } from '@/components/book'
import {
  Accordion,
  Badge,
  Button,
  Card,
  Checkbox,
  Container,
  EmptyState,
  FormField,
  Input,
  PageHeader,
  Pagination,
  Rating,
  Section,
  SectionHeader,
  Select,
  StatCard,
  Textarea,
} from '@/components/ui'
import { BOOKS } from '@/data/books'
import { CATEGORIES } from '@/data/categories'
import { FAQS } from '@/data/faqs'
import { FEATURES } from '@/data/features'
import { LIBRARY_RULES } from '@/data/rules'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

// Living style guide: open /ui-kit while the dev server runs to see every shared component.
// Copy the usage from here instead of building your own version.
function Demo({ title, children }) {
  return (
    <div className="mb-12">
      <h3 className="border-line text-muted mb-4 border-b pb-2 text-sm font-semibold tracking-wide uppercase">
        {title}
      </h3>
      {children}
    </div>
  )
}

export default function UiKitPage() {
  useDocumentTitle('UI Kit')
  const [page, setPage] = useState(1)

  return (
    <>
      <PageHeader
        title="UI Kit"
        description="Every reusable component in one place. Reuse these - do not rebuild them."
        breadcrumbs={[{ label: 'UI Kit' }]}
      />
      <Container className="py-12">
        <Demo title="Button - variants">
          <div className="flex flex-wrap gap-3">
            <Button>Primary</Button>
            <Button variant="accent">Accent</Button>
            <Button variant="gold">Gold</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
            <Button disabled>Disabled</Button>
          </div>
        </Demo>

        <Demo title="Button - sizes and icons">
          <div className="flex flex-wrap items-center gap-3">
            <Button size="sm">Small</Button>
            <Button size="md" icon={Search}>
              Medium
            </Button>
            <Button size="lg" variant="gold" icon={Search}>
              Large
            </Button>
          </div>
        </Demo>

        <Demo title="Badge">
          <div className="flex flex-wrap gap-2">
            <Badge>Neutral</Badge>
            <Badge tone="success">Available</Badge>
            <Badge tone="danger">Borrowed</Badge>
            <Badge tone="warning">Due soon</Badge>
            <Badge tone="gold">New</Badge>
            <Badge tone="dark">Staff pick</Badge>
          </div>
        </Demo>

        <Demo title="Rating">
          <Rating value={4.6} count={128} />
        </Demo>

        <Demo title="Form fields">
          <div className="grid max-w-xl gap-4">
            <FormField label="Email" required hint="Use your university email.">
              {(p) => (
                <Input {...p} icon={Mail} type="email" placeholder="you@seu.edu.bd" />
              )}
            </FormField>
            <FormField label="Password" error="Password must be at least 8 characters.">
              {(p) => <Input {...p} type="password" defaultValue="123" />}
            </FormField>
            <FormField label="Department">
              {(p) => (
                <Select
                  {...p}
                  placeholder="Choose..."
                  options={[
                    { value: 'cse', label: 'CSE' },
                    { value: 'eee', label: 'EEE' },
                  ]}
                />
              )}
            </FormField>
            <FormField label="Message">
              {(p) => <Textarea {...p} placeholder="Write here..." />}
            </FormField>
            <Checkbox label="Remember me" />
          </div>
        </Demo>

        <Demo title="SearchBar">
          <SearchBar onSearch={(text) => alert(`Search: ${text}`)} className="max-w-xl" />
        </Demo>

        <Demo title="Card, StatCard">
          <div className="grid gap-4 sm:grid-cols-3">
            <Card>
              <StatCard value="12,000+" label="Books" />
            </Card>
            <Card>
              <StatCard value="3,500+" label="Members" />
            </Card>
            <Card hover>
              <StatCard value="24/7" label="E-book access" />
            </Card>
          </div>
        </Demo>

        <Demo title="FeatureCard (data/features.js)">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.slice(0, 3).map((f) => (
              <FeatureCard key={f.id} {...f} />
            ))}
          </div>
        </Demo>

        <Demo title="RuleCard (data/rules.js)">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {LIBRARY_RULES.slice(0, 3).map((r) => (
              <RuleCard key={r.id} {...r} />
            ))}
          </div>
        </Demo>

        <Demo title="CategoryCard (data/categories.js)">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.slice(0, 4).map((c) => (
              <CategoryCard key={c.id} category={c} />
            ))}
          </div>
        </Demo>

        <Demo title="BookGrid / BookCard / BookCover">
          <BookGrid books={BOOKS.slice(0, 4)} />
        </Demo>

        <Demo title="Accordion (data/faqs.js)">
          <Accordion items={FAQS.slice(0, 3)} className="max-w-2xl" />
        </Demo>

        <Demo title="EmptyState">
          <EmptyState
            title="No books found"
            description="Try a different keyword."
            action={<Button variant="outline">Clear filters</Button>}
          />
        </Demo>

        <Demo title="Pagination">
          <Pagination page={page} totalPages={4} onChange={setPage} />
        </Demo>
      </Container>

      <Section tone="tint">
        <SectionHeader
          eyebrow="Section"
          title="Section + SectionHeader"
          description="Use Section for every full-width band of a page."
        />
        <p className="text-muted">Tones available: default, tint, dark.</p>
      </Section>
    </>
  )
}
