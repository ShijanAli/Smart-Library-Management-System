import { cn } from '@/utils/cn'

const TONES = {
  neutral: 'bg-tint text-brand',
  success: 'bg-green-100 text-success',
  danger: 'bg-red-100 text-danger',
  warning: 'bg-amber-100 text-warning',
  gold: 'bg-gold/20 text-ink',
  dark: 'bg-ink text-white',
}

export default function Badge({ tone = 'neutral', icon: Icon, className, children }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold',
        TONES[tone],
        className,
      )}
    >
      {Icon && <Icon className="size-3.5" aria-hidden="true" />}
      {children}
    </span>
  )
}
