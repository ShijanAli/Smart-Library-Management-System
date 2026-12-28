import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/utils/cn'

// items = [{ id, question, answer }]  (see data/faqs.js). One item open at a time.
export default function Accordion({ items, className }) {
  const [openId, setOpenId] = useState(null)
  return (
    <div
      className={cn(
        'divide-line rounded-card border-line shadow-card divide-y border bg-white',
        className,
      )}
    >
      {items.map((item) => {
        const open = openId === item.id
        return (
          <div key={item.id}>
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpenId(open ? null : item.id)}
              className="hover:text-brand flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold"
            >
              {item.question}
              <ChevronDown
                className={cn(
                  'text-muted size-5 shrink-0 transition-transform',
                  open && 'rotate-180',
                )}
                aria-hidden="true"
              />
            </button>
            {open && <p className="text-muted px-5 pb-5">{item.answer}</p>}
          </div>
        )
      })}
    </div>
  )
}
