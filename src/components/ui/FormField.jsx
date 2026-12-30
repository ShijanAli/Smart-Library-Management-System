import { useId } from 'react'
import { cn } from '@/utils/cn'

// Label + control + hint/error. The control is passed as a render function so the
// id / aria props are wired automatically:
//   <FormField label="Email" error={err}>{(p) => <Input {...p} type="email" />}</FormField>
export default function FormField({ label, hint, error, required, className, children }) {
  const id = useId()
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined
  return (
    <div className={cn('space-y-1.5', className)}>
      {label && (
        <label htmlFor={id} className="text-sm font-medium">
          {label} {required && <span className="text-danger">*</span>}
        </label>
      )}
      {children({
        id,
        'aria-describedby': describedBy,
        'aria-invalid': error ? true : undefined,
      })}
      {error ? (
        <p id={`${id}-error`} className="text-danger text-sm">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="text-muted text-sm">
            {hint}
          </p>
        )
      )}
    </div>
  )
}
