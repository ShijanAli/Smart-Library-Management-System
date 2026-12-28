import { Star } from 'lucide-react'
import { cn } from '@/utils/cn'

// <Rating value={4.6} count={128} />
export default function Rating({ value, count, size = 'sm', className }) {
  const iconSize = size === 'lg' ? 'size-5' : 'size-4'
  return (
    <div
      className={cn('flex items-center gap-1.5', className)}
      aria-label={`Rated ${value} out of 5`}
    >
      <div className="flex">
        {[1, 2, 3, 4, 5].map((n) => (
          <Star
            key={n}
            className={cn(
              iconSize,
              n <= Math.round(value) ? 'fill-gold text-gold' : 'fill-line text-line',
            )}
            aria-hidden="true"
          />
        ))}
      </div>
      <span className="text-sm font-semibold">{value.toFixed(1)}</span>
      {count != null && <span className="text-muted text-sm">({count})</span>}
    </div>
  )
}
