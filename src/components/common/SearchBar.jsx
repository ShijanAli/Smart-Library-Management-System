import { useState } from 'react'
import { Search } from 'lucide-react'
import { cn } from '@/utils/cn'
import { Button, Input } from '@/components/ui'

// Controlled search box. The parent decides what "search" does:
//   <SearchBar defaultValue={q} onSearch={(text) => setFilter('query', text)} />
export default function SearchBar({
  defaultValue = '',
  onSearch,
  placeholder = 'Search by title, author or ISBN...',
  buttonLabel = 'Search',
  className,
}) {
  const [value, setValue] = useState(defaultValue)
  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault()
        onSearch(value)
      }}
      className={cn('flex w-full gap-2', className)}
    >
      <div className="flex-1">
        <Input
          icon={Search}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          aria-label="Search books"
        />
      </div>
      <Button type="submit" variant="gold">
        {buttonLabel}
      </Button>
    </form>
  )
}
