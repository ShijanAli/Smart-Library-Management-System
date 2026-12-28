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
        <div className="bg-brand relative overflow-hidden rounded-3xl px-6 py-12 text-center text-white sm:px-12">
          <div
            className="bg-accent/50 pointer-events-none absolute -right-10 -bottom-20 size-64 rounded-full blur-2xl"
            aria-hidden="true"
          />
          <h2 className="relative text-2xl font-bold sm:text-3xl">{title}</h2>
          <p className="relative mx-auto mt-3 max-w-xl text-white/75">{text}</p>
          <div className="relative mt-7 flex flex-wrap justify-center gap-3">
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
