import { cn } from '@/utils/cn'
import { FIELD_BASE } from './fieldStyles'

// <Input icon={Mail} type="email" placeholder="you@seu.edu.bd" />
export default function Input({ icon: Icon, className, ...props }) {
  return (
    <div className="relative">
      {Icon && (
        <Icon
          className="text-muted pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2"
          aria-hidden="true"
        />
      )}
      <input
        className={cn(FIELD_BASE, 'h-11', Icon ? 'pr-4 pl-10' : 'px-4', className)}
        {...props}
      />
    </div>
  )
}
