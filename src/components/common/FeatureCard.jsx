import { Card, IconBox } from '@/components/ui'
import { getIcon } from './iconMap'

// Works for FEATURES, LIBRARY_RULES or any item shaped { icon, title, text }.
export default function FeatureCard({ icon, title, text }) {
  return (
    <Card hover className="h-full">
      <IconBox icon={getIcon(icon)} />
      <h3 className="mt-4 text-lg font-semibold">{title}</h3>
      <p className="text-muted mt-1.5">{text}</p>
    </Card>
  )
}
