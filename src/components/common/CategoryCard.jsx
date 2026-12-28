import { Link } from 'react-router-dom'
import { catalogByCategoryPath } from '@/config/routes'
import { Card, IconBox } from '@/components/ui'
import { pluralize } from '@/utils/format'
import { countBooksInCategory } from '@/utils/books'
import { getIcon } from './iconMap'

export default function CategoryCard({ category }) {
  return (
    <Link to={catalogByCategoryPath(category.id)} className="block h-full">
      <Card hover className="h-full">
        <IconBox icon={getIcon(category.icon)} />
        <h3 className="mt-4 text-lg font-semibold">{category.name}</h3>
        <p className="text-muted mt-1 text-sm">{category.description}</p>
        <p className="text-accent mt-3 text-sm font-semibold">
          {pluralize(countBooksInCategory(category.id), 'book')}
        </p>
      </Card>
    </Link>
  )
}
