import { cn } from '@/utils/cn'

// One bold shape per subject, drawn on a 300 x 400 cover in the book's second color.
// Keep the drawing between y = 150 and y = 340: the title is above it, the author below.
const ARTWORK = {
  programming: (
    <path d="M118 175 46 247l72 72M182 175l72 72-72 72" fill="none" strokeWidth="34" />
  ),
  'computer-science': (
    <g fill="none" strokeWidth="14" transform="translate(0 45)">
      <path d="M150 130v60M150 190l-80 70M150 190l80 70M70 260v60M230 260v60" />
      <g fill="currentColor">
        <circle cx="150" cy="130" r="24" />
        <circle cx="70" cy="270" r="24" />
        <circle cx="230" cy="270" r="24" />
      </g>
    </g>
  ),
  'data-ai': (
    <g fill="none" strokeWidth="12">
      <circle cx="210" cy="280" r="30" />
      <circle cx="210" cy="280" r="66" />
      <circle cx="210" cy="280" r="102" />
    </g>
  ),
  'software-engineering': (
    <g stroke="none" transform="translate(0 -48)">
      <path d="M40 180h100v100H40zM150 290h100v100H150z" />
      <path d="M150 180h100v100H150z" opacity=".55" />
      <path d="M40 290h100v100H40z" opacity=".3" />
    </g>
  ),
  mathematics: (
    <g fill="none" strokeWidth="12">
      <circle cx="110" cy="260" r="80" />
      <circle cx="190" cy="260" r="80" />
    </g>
  ),
  literature: (
    <g fill="none" strokeWidth="16">
      <path d="M-20 230q42-36 85 0t85 0 85 0 85 0M-20 280q42-36 85 0t85 0 85 0 85 0M-20 330q42-36 85 0t85 0 85 0 85 0M-20 380q42-36 85 0t85 0 85 0 85 0" />
      <circle cx="215" cy="176" r="30" fill="currentColor" stroke="none" />
    </g>
  ),
  business: (
    <path
      d="M40 300h46v100H40zM106 260h46v140h-46zM172 210h46v190h-46zM238 160h46v240h-46z"
      stroke="none"
    />
  ),
}

// Generated cover (color + artwork + title), so we need no image files.
// Text is sized with cqw (% of the cover width), so it looks right at every size.
// When real covers exist later, change ONLY this file.
export default function BookCover({ book, className }) {
  return (
    <div
      className={cn(
        '@container relative aspect-[3/4] overflow-hidden rounded-l-xs rounded-r-md text-left text-white shadow-md',
        className,
      )}
      style={{ backgroundColor: book.coverFrom }}
      role="img"
      aria-label={`Cover of ${book.title}`}
    >
      <svg
        viewBox="0 0 300 400"
        className="absolute inset-0 size-full opacity-60"
        style={{ color: book.coverTo }}
        fill="currentColor"
        stroke="currentColor"
        aria-hidden="true"
      >
        {ARTWORK[book.categoryId]}
      </svg>
      <div
        className="absolute inset-x-0 bottom-0 h-[15%]"
        style={{ backgroundColor: book.coverFrom }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-y-0 left-0 w-[5%] border-r border-white/15 bg-black/20"
        aria-hidden="true"
      />
      <div className="absolute inset-x-0 top-0 pt-[9cqw] pr-[7cqw] pl-[12cqw]">
        <p className="font-display line-clamp-4 pb-[2cqw] text-[10cqw] leading-[1.12] font-bold">
          {book.title}
        </p>
      </div>
      <p className="absolute right-[7cqw] bottom-[6cqw] left-[12cqw] text-[5.4cqw] leading-tight font-semibold">
        {book.author}
      </p>
    </div>
  )
}
