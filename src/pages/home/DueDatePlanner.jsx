import { useState } from 'react'
import { SITE } from '@/config/site'
import { FINE_RATE_BDT, LIBRARY_RULES } from '@/data/rules'
import { formatBDT, pluralize } from '@/utils/format'

const ruleValue = (id) => LIBRARY_RULES.find((r) => r.id === id).value
const LOAN_DAYS = parseInt(ruleValue('period'), 10)
const MAX_LATE_DAYS = 30

const pad = (n) => String(n).padStart(2, '0')
const toInputValue = (d) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

// Built from parts, because new Date('2026-12-29') would be read as UTC.
function addDays(inputValue, days) {
  const [year, month, day] = inputValue.split('-').map(Number)
  return new Date(year, month - 1, day + days)
}

const longDate = (d) =>
  d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })

// Pick a borrow date and see the due date; drag the slider to see what being late costs.
export default function DueDatePlanner() {
  const [borrowed, setBorrowed] = useState(() => toInputValue(new Date()))
  const [lateDays, setLateDays] = useState(3)

  const due = addDays(borrowed, LOAN_DAYS)
  const dueOnClosedDay = due.getDay() === SITE.schedule.closedDay

  return (
    <div className="text-ink rounded-lg bg-white">
      <div className="border-line flex flex-wrap items-center justify-between gap-3 border-b border-dashed px-6 py-5 sm:px-8">
        <label htmlFor="borrow-date" className="font-semibold">
          I borrow a book on
        </label>
        <input
          id="borrow-date"
          type="date"
          required
          value={borrowed}
          // An emptied field gives '', so the last good date stays.
          onChange={(e) => e.target.value && setBorrowed(e.target.value)}
          className="border-line h-11 rounded-lg border px-3 font-medium"
        />
      </div>

      <div className="px-6 py-7 sm:px-8" aria-live="polite">
        <p className="text-muted font-medium">Bring it back by</p>
        <p className="font-display text-brand mt-1 text-3xl leading-tight font-bold sm:text-[2.5rem]">
          {longDate(due)}
        </p>
        {dueOnClosedDay && (
          <p className="text-danger mt-2 font-medium">
            The library is closed that day, so come a day earlier.
          </p>
        )}
      </div>

      <div className="bg-tint rounded-b-lg px-6 py-6 sm:px-8">
        <div className="flex items-end justify-between gap-4">
          <label htmlFor="late-days" className="font-semibold">
            {lateDays === 0
              ? 'Returned on time'
              : `Returned ${pluralize(lateDays, 'day')} late`}
          </label>
          <output htmlFor="late-days" className="font-display text-2xl font-bold">
            {lateDays === 0 ? 'No fine' : formatBDT(lateDays * FINE_RATE_BDT)}
          </output>
        </div>
        <input
          id="late-days"
          type="range"
          min="0"
          max={MAX_LATE_DAYS}
          value={lateDays}
          onChange={(e) => setLateDays(Number(e.target.value))}
          className="accent-brand mt-3 h-8 w-full cursor-pointer"
        />
      </div>
    </div>
  )
}
