import { cn } from '@/utils/cn'
import { FIELD_BASE } from './fieldStyles'

export default function Textarea({ className, rows = 5, ...props }) {
  return (
    <textarea rows={rows} className={cn(FIELD_BASE, 'px-4 py-3', className)} {...props} />
  )
}
