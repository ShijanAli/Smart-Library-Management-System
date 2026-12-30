import Container from './Container'
import Breadcrumbs from './Breadcrumbs'

// The title area at the top of every inner page. `stats` shows a few numbers on the right.
//   <PageHeader title="Catalog" description="..." breadcrumbs={[{ label: 'Catalog' }]}
//     stats={[{ label: 'Titles', value: 12 }]} />
export default function PageHeader({
  title,
  description,
  breadcrumbs = [],
  stats,
  children,
}) {
  return (
    <header className="border-line border-b bg-white">
      <Container className="py-10 sm:py-14">
        {breadcrumbs.length > 0 && <Breadcrumbs items={breadcrumbs} />}
        <div className="mt-6 flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
          <div className="max-w-xl">
            <h1 className="font-display text-4xl leading-tight font-bold tracking-tight text-balance sm:text-5xl">
              {title}
            </h1>
            {description && <p className="text-muted mt-3 text-lg">{description}</p>}
            {children && <div className="mt-6">{children}</div>}
          </div>
          {stats && (
            <dl className="divide-line grid w-full grid-cols-2 gap-y-5 sm:flex sm:w-auto sm:divide-x">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col-reverse sm:px-7 sm:first:pl-0 sm:last:pr-0"
                >
                  <dt className="text-muted text-sm">{stat.label}</dt>
                  <dd className="font-display text-brand text-3xl font-bold">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </Container>
    </header>
  )
}
