import { cn } from '@/utils/cn'

export default function Checkbox({ label, className, ...props }) {
  return (
    <label className={cn('flex cursor-pointer items-center gap-2.5 text-sm', className)}>
      <input
        type="checkbox"
        className="border-line accent-brand size-4 rounded"
        {...props}
      />
      {label}
    </label>
  )
}
