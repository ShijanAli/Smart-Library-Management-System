import { cn } from '@/utils/cn'

// White rounded box with soft shadow. `hover` adds the lift effect for clickable cards.
export default function Card({
  as: Tag = 'div',
  hover = false,
  padded = true,
  className,
  children,
  ...props
}) {
  return (
    <Tag
      className={cn(
        'rounded-card border-line shadow-card border bg-white',
        padded && 'p-5 sm:p-6',
        hover && 'hover:shadow-lift transition-all duration-200 hover:-translate-y-1',
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  )
}
