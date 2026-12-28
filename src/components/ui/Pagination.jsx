import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/utils/cn'
import Button from './Button'

// Pair it with the usePagination hook.
export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null
  return (
    <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-2">
      <Button
        variant="outline"
        size="sm"
        icon={ChevronLeft}
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
      >
        Prev
      </Button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onChange(n)}
          aria-current={n === page ? 'page' : undefined}
          className={cn(
            'size-9 rounded-lg text-sm font-semibold',
            n === page ? 'bg-brand text-white' : 'hover:bg-tint',
          )}
        >
          {n}
        </button>
      ))}
      <Button
        variant="outline"
        size="sm"
        iconRight={ChevronRight}
        disabled={page === totalPages}
        onClick={() => onChange(page + 1)}
      >
        Next
      </Button>
    </nav>
  )
}
