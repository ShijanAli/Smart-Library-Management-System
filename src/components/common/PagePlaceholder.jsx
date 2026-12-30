import { Construction } from 'lucide-react'
import { Card, Container, PageHeader } from '@/components/ui'

// Temporary body of an unfinished page. DELETE it when you build your page.
export default function PagePlaceholder({ title, description, owner, todo = [] }) {
  return (
    <>
      <PageHeader
        title={title}
        description={description}
        breadcrumbs={[{ label: title }]}
      />
      <Container className="py-14">
        <Card className="mx-auto max-w-2xl text-center">
          <Construction className="text-gold mx-auto size-10" aria-hidden="true" />
          <h2 className="mt-3 text-xl font-semibold">This page is not built yet</h2>
          {owner && (
            <p className="text-muted mt-1">
              Assigned to: <strong className="text-ink">{owner}</strong>
            </p>
          )}
          {todo.length > 0 && (
            <ul className="text-muted mx-auto mt-5 max-w-md space-y-1.5 text-left text-sm">
              {todo.map((t) => (
                <li key={t} className="list-inside list-disc">
                  {t}
                </li>
              ))}
            </ul>
          )}
        </Card>
      </Container>
    </>
  )
}
