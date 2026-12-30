import { SearchX } from 'lucide-react'

export default function EmptyState({ icon: Icon = SearchX, title, description, action }) {
  return (
    <div className="rounded-card border-line flex flex-col items-center border border-dashed bg-white px-6 py-14 text-center">
      <div className="bg-tint text-brand mb-4 grid size-14 place-items-center rounded-full">
        <Icon className="size-7" aria-hidden="true" />
      </div>
      <h3 className="text-lg font-semibold">{title}</h3>
      {description && <p className="text-muted mt-1 max-w-sm">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}
