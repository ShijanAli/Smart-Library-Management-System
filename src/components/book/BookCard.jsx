import { Link } from 'react-router-dom'
import { Tablet } from 'lucide-react'
import { bookPath } from '@/config/routes'
import { Badge, Card, Rating } from '@/components/ui'
import { getCategoryById } from '@/utils/books'
import AvailabilityBadge from './AvailabilityBadge'
import BookCover from './BookCover'

export default function BookCard({ book }) {
  const category = getCategoryById(book.categoryId)
  return (
    <Link to={bookPath(book.id)} className="block h-full">
      <Card hover padded={false} className="flex h-full flex-col p-4">
        <BookCover book={book} />
        <div className="mt-4 flex flex-1 flex-col">
          <p className="text-accent text-xs font-semibold">{category?.name}</p>
          <h3 className="mt-1 line-clamp-2 font-semibold">{book.title}</h3>
          <p className="text-muted mt-0.5 text-sm">{book.author}</p>
          <Rating value={book.rating} count={book.ratingCount} className="mt-2" />
          <div className="mt-auto flex flex-wrap gap-1.5 pt-3">
            <AvailabilityBadge book={book} />
            {book.hasEbook && <Badge icon={Tablet}>E-book</Badge>}
          </div>
        </div>
      </Card>
    </Link>
  )
}
