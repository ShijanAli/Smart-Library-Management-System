import { Link } from 'react-router-dom'
import { cn } from '@/utils/cn'

const VARIANTS = {
  primary: 'bg-brand text-white hover:bg-brand-dark shadow-sm',
  accent: 'bg-accent text-white hover:bg-accent/90 shadow-sm',
  gold: 'bg-gold text-ink hover:bg-gold/90 shadow-sm',
  outline: 'border border-line bg-white text-ink hover:border-brand hover:text-brand',
  ghost: 'text-brand hover:bg-tint',
  danger: 'bg-danger text-white hover:bg-danger/90',
}

const SIZES = {
  sm: 'h-9 px-3.5 text-sm gap-1.5',
  md: 'h-11 px-5 text-sm gap-2',
  lg: 'h-12 px-7 text-base gap-2',
}

/**
 * One button for the whole app.
 *   <Button>Save</Button>
 *   <Button to={ROUTES.catalog} variant="gold" size="lg" icon={Search}>Browse</Button>
 *   <Button href="https://..." variant="outline">External</Button>
 * `to` renders a router <Link>, `href` an <a>, otherwise a <button>.
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconRight: IconRight,
  fullWidth = false,
  to,
  href,
  className,
  children,
  ...props
}) {
  const classes = cn(
    'inline-flex shrink-0 items-center justify-center rounded-xl font-semibold transition-colors',
    'disabled:pointer-events-none disabled:opacity-50',
    VARIANTS[variant],
    SIZES[size],
    fullWidth && 'w-full',
    className,
  )
  const content = (
    <>
      {Icon && <Icon className="size-4" aria-hidden="true" />}
      {children}
      {IconRight && <IconRight className="size-4" aria-hidden="true" />}
    </>
  )

  if (to)
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    )
  if (href)
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    )
  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  )
}
