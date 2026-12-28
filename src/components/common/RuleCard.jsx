import { Card, IconBox } from '@/components/ui'
import { getIcon } from './iconMap'

// One library rule: icon, big value, title and a small note (data/rules.js).
export default function RuleCard({ icon, title, value, note }) {
  return (
    <Card className="flex items-start gap-4">
      <IconBox icon={getIcon(icon)} tone="gold" />
      <div>
        <p className="text-muted text-sm">{title}</p>
        <p className="text-xl font-bold">{value}</p>
        <p className="text-muted mt-0.5 text-sm">{note}</p>
      </div>
    </Card>
  )
}
