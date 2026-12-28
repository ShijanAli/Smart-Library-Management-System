import { Badge } from '@/components/ui'
import { isAvailable } from '@/utils/books'

// Green "3 of 6 available" or red "All copies borrowed".
export default function AvailabilityBadge({ book, detailed = false }) {
  if (!isAvailable(book)) return <Badge tone="danger">All copies borrowed</Badge>
  return (
    <Badge tone="success">
      {detailed
        ? `${book.availableCopies} of ${book.totalCopies} available`
        : 'Available'}
    </Badge>
  )
}
