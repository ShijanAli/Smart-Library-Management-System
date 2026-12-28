import { cn } from '@/utils/cn'

// Generated cover (gradient + title), so we need no image files.
// When real covers exist later, change ONLY this file.
export default function BookCover({ book, className }) {
  return (
    <div
      className={cn(
        'relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-lg p-4 text-white shadow-md',
        className,
      )}
      style={{
        backgroundImage: `linear-gradient(145deg, ${book.coverFrom}, ${book.coverTo})`,
      }}
      role="img"
      aria-label={`Cover of ${book.title}`}
    >
      <div className="absolute inset-y-0 left-0 w-2.5 bg-black/20" aria-hidden="true" />
      <p className="pl-2 text-[0.65rem] font-semibold tracking-widest uppercase opacity-80">
        {book.author}
      </p>
      <p className="pl-2 text-lg leading-tight font-bold text-balance">{book.title}</p>
    </div>
  )
}
