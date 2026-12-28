import { Link } from 'react-router-dom'
import { BookOpen } from 'lucide-react'
import { ROUTES } from '@/config/routes'
import { SITE } from '@/config/site'
import { cn } from '@/utils/cn'

export default function Logo({ light = false, className }) {
  return (
    <Link
      to={ROUTES.home}
      className={cn(
        'flex items-center gap-2.5 text-lg font-bold',
        light ? 'text-white' : 'text-brand',
        className,
      )}
    >
      <span className="bg-brand ring-gold/70 grid size-9 place-items-center rounded-xl text-white shadow-sm ring-2">
        <BookOpen className="size-5" aria-hidden="true" />
      </span>
      {SITE.name}
    </Link>
  )
}
