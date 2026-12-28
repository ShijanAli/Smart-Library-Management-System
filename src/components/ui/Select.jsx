import { ChevronDown } from 'lucide-react'
import { cn } from '@/utils/cn'
import { FIELD_BASE } from './fieldStyles'

// options = [{ value, label }]. Pass `placeholder` to add an empty first option.
export default function Select({ options, placeholder, className, ...props }) {
  return (
    <div className="relative">
      <select
        className={cn(FIELD_BASE, 'h-11 appearance-none pr-10 pl-4', className)}
        {...props}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown
        className="text-muted pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2"
        aria-hidden="true"
      />
    </div>
  )
}
