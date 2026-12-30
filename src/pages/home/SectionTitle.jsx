import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

// Heading of a home page section, with an optional "see all" link on the right.
//   <SectionTitle title="New on the shelf" link={{ label: 'All new arrivals', to: ROUTES.newArrivals }} />
export default function SectionTitle({ title, text, link }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 sm:mb-12">
      <div className="max-w-2xl">
        <h2 className="font-display text-3xl leading-tight font-bold tracking-tight text-balance sm:text-[2.75rem]">
          {title}
        </h2>
        {text && <p className="text-muted mt-3 text-lg">{text}</p>}
      </div>
      {link && (
        <Link
          to={link.to}
          className="group text-brand decoration-gold inline-flex items-center gap-2 py-2 font-semibold underline decoration-2 underline-offset-8"
        >
          {link.label}
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
            aria-hidden="true"
          />
        </Link>
      )}
    </div>
  )
}
