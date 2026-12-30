import { ROUTES } from '@/config/routes'
import { Button, Container } from '@/components/ui'

// Dark "join us" strip. Every prop has a default, so <CtaBanner /> just works.
export default function CtaBanner({
  title = 'Ready to start reading?',
  text = 'Create a free account to borrow, reserve and read e-books.',
  primary = { label: 'Create account', to: ROUTES.register },
  secondary = { label: 'Browse catalog', to: ROUTES.catalog },
}) {
  return (
    <section className="py-14 sm:py-20">
      <Container>
        <div className="bg-brand flex flex-col gap-7 rounded-2xl px-6 py-10 text-white sm:px-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-bold text-balance">{title}</h2>
            <p className="mt-2 text-white/75">{text}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button to={primary.to} variant="gold" size="lg">
              {primary.label}
            </Button>
            <Button
              to={secondary.to}
              variant="outline"
              size="lg"
              className="border-white/30 bg-transparent text-white hover:border-white hover:bg-white/10 hover:text-white"
            >
              {secondary.label}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}
