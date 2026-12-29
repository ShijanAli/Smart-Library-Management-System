import { CtaBanner, FeatureCard } from '@/components/common'
import {
  Badge,
  Card,
  PageHeader,
  Section,
  SectionHeader,
  StatCard,
} from '@/components/ui'
import { SITE } from '@/config/site'
import { BOOKS } from '@/data/books'
import { CATEGORIES } from '@/data/categories'
import { FEATURES } from '@/data/features'
import { TEAM } from '@/data/team'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { getEbooks } from '@/utils/books'

const STATS = [
  { value: BOOKS.length, label: 'Books' },
  { value: CATEGORIES.length, label: 'Subjects' },
  { value: getEbooks().length, label: 'E-books' },
  { value: TEAM.length, label: 'Team members' },
]

// "Jannatul Fardous Sagarika" -> "JS" (first and last name letters)
const initials = (name) => {
  const words = name.split(' ')
  return (words[0][0] + words[words.length - 1][0]).toUpperCase()
}

export default function AboutPage() {
  useDocumentTitle('About Us')

  return (
    <>
      <PageHeader
        title="About Us"
        description="The team and the idea behind Smart Library"
        breadcrumbs={[{ label: 'About' }]}
      />

      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeader
              eyebrow="Our mission"
              title="A library that fits in your pocket"
              className="mb-4 sm:mb-5"
            />
            <p className="text-muted leading-7">
              Students at {SITE.university} lose time searching shelves, waiting in queues
              and guessing if a book is free. Smart Library puts the whole catalog online,
              so you can search, check availability, reserve a title and read e-books
              before you even leave your room.
            </p>
            <p className="text-muted mt-4 leading-7">
              We built it as a System Design course project. Every screen follows the
              requirements, use cases and ER diagram we prepared as a team.
            </p>
          </div>
          <Card className="grid grid-cols-2 gap-6 py-8">
            {STATS.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </Card>
        </div>
      </Section>

      <Section tone="tint">
        <SectionHeader
          align="center"
          eyebrow="What you get"
          title="Built around the reader"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.id} {...feature} />
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader
          align="center"
          eyebrow="Group 01 - CSE 346.2"
          title="Meet the team"
          description={`Students of ${SITE.university} who designed and built this system.`}
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM.map((member) => (
            <Card key={member.id} className="flex items-center gap-4">
              <div className="bg-brand grid size-14 shrink-0 place-items-center rounded-full text-lg font-bold text-white">
                {initials(member.name)}
              </div>
              <div className="min-w-0">
                <h3 className="font-semibold">{member.name}</h3>
                <p className="text-muted text-sm">ID: {member.studentId}</p>
                <Badge
                  tone={member.role === 'Team Lead' ? 'gold' : 'neutral'}
                  className="mt-1.5"
                >
                  {member.role}
                </Badge>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <CtaBanner />
    </>
  )
}
