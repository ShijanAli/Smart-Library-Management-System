import { cn } from '@/utils/cn'
import Container from './Container'

const TONES = {
  default: '',
  tint: 'bg-tint/60',
  dark: 'bg-brand text-white',
}

// A full-width band of a page: <Section tone="tint"> ... </Section>
export default function Section({
  tone = 'default',
  className,
  containerClassName,
  children,
  ...props
}) {
  return (
    <section className={cn('py-14 sm:py-20', TONES[tone], className)} {...props}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  )
}
