import { cn } from '@/utils/cn'

// The rounded square that holds an icon (used by feature, rule and category cards).
export default function IconBox({ icon: Icon, tone = 'tint', size = 'md', className }) {
  return (
    <div
      className={cn(
        'grid shrink-0 place-items-center rounded-xl',
        tone === 'tint' ? 'bg-tint text-brand' : 'bg-gold/20 text-ink',
        size === 'md' ? 'size-12' : 'size-10',
        className,
      )}
    >
      <Icon className={size === 'md' ? 'size-6' : 'size-5'} aria-hidden="true" />
    </div>
  )
}
