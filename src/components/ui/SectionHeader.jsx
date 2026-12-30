import { cn } from '@/utils/cn'

// Small colored label + big serif title + optional text + optional right-side action.
export default function SectionHeader({
  eyebrow,
  title,
  description,
  action,
  align = 'left',
  light = false,
  className,
}) {
  return (
    <div
      className={cn(
        'mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between',
        align === 'center' && 'items-center text-center sm:flex-col sm:items-center',
        className,
      )}
    >
      <div className={cn('max-w-2xl', align === 'center' && 'mx-auto')}>
        {eyebrow && (
          <p
            className={cn(
              'mb-2 text-sm font-semibold',
              light ? 'text-gold' : 'text-accent',
            )}
          >
            {eyebrow}
          </p>
        )}
        <h2 className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          {title}
        </h2>
        {description && (
          <p className={cn('mt-3 text-base', light ? 'text-white/75' : 'text-muted')}>
            {description}
          </p>
        )}
      </div>
      {action}
    </div>
  )
}
