import Container from './Container'
import Breadcrumbs from './Breadcrumbs'

// The dark title band at the top of every inner page.
//   <PageHeader title="Catalog" description="..." breadcrumbs={[{ label: 'Catalog' }]} />
export default function PageHeader({ title, description, breadcrumbs = [], children }) {
  return (
    <header className="bg-brand relative overflow-hidden text-white">
      <div
        className="bg-accent/50 pointer-events-none absolute -top-24 -right-16 size-72 rounded-full blur-2xl"
        aria-hidden="true"
      />
      <Container className="relative py-12 sm:py-16">
        {breadcrumbs.length > 0 && (
          <div className="mb-4">
            <Breadcrumbs items={breadcrumbs} light />
          </div>
        )}
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
        {description && (
          <p className="mt-3 max-w-2xl text-base text-white/75 sm:text-lg">
            {description}
          </p>
        )}
        {children && <div className="mt-6">{children}</div>}
      </Container>
    </header>
  )
}
