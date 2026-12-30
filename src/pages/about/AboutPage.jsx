import { CtaBanner, getIcon } from '@/components/common'
import { Badge, PageHeader, Section, SectionHeader } from '@/components/ui'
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
        description="The team and the idea behind Smart Library."
        breadcrumbs={[{ label: 'About' }]}
        stats={STATS}
      />

      <Section>
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <h2 className="font-display text-4xl leading-tight font-bold tracking-tight text-balance sm:text-5xl">
            A library that fits in your pocket
          </h2>
          <div className="text-lg leading-8">
            <p>
              Students at {SITE.university} lose time searching shelves, waiting in queues
              and guessing if a book is free. Smart Library puts the whole catalog online,
              so you can search, check availability, reserve a title and read e-books
              before you even leave your room.
            </p>
            <p className="text-muted mt-4">
              We built it as a System Design course project. Every screen follows the
              requirements, use cases and ER diagram we prepared as a team.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="tint">
        <SectionHeader title="Built around the reader" />
        <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ id, icon, title, text }) => {
            const Icon = getIcon(icon)
            return (
              <div key={id} className="border-ink border-t-2 pt-5">
                <Icon className="text-accent size-6" aria-hidden="true" />
                <h3 className="font-display mt-4 text-xl font-semibold">{title}</h3>
                <p className="text-muted mt-2">{text}</p>
              </div>
            )
          })}
        </div>
      </Section>

      <Section className="pb-0 sm:pb-0">
        <SectionHeader
          title="Meet the team"
          description={`Group 01, CSE 346.2. Students of ${SITE.university} who designed and built this system.`}
        />
        <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {TEAM.map((member) => (
            <li key={member.id} className="border-line border-t pt-5">
              <div
                className="bg-tint text-brand font-display grid size-16 place-items-center rounded-full text-xl font-bold"
                aria-hidden="true"
              >
                {initials(member.name)}
              </div>
              <h3 className="mt-4 leading-snug font-semibold">{member.name}</h3>
              <p className="text-muted mt-1 text-sm">ID: {member.studentId}</p>
              <Badge
                tone={member.role === 'Team Lead' ? 'gold' : 'neutral'}
                className="mt-3"
              >
                {member.role}
              </Badge>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBanner />
    </>
  )
}
