import { Home } from 'lucide-react'
import { ROUTES } from '@/config/routes'
import { Button, Container } from '@/components/ui'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export default function NotFoundPage() {
  useDocumentTitle('Page not found')
  return (
    <Container className="py-24 text-center">
      <p className="text-brand text-7xl font-extrabold">404</p>
      <h1 className="mt-4 text-2xl font-bold">This page does not exist</h1>
      <p className="text-muted mt-2">The link may be broken or the page was moved.</p>
      <Button to={ROUTES.home} icon={Home} className="mt-8">
        Back to home
      </Button>
    </Container>
  )
}
