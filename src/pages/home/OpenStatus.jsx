import { SITE } from '@/config/site'
import { cn } from '@/utils/cn'

const { closedDay, opensAt, closesAt, timeZone } = SITE.schedule
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const hour12 = (h) => `${h % 12 || 12} ${h < 12 ? 'AM' : 'PM'}`

// Uses the library's own clock (Dhaka), wherever the visitor is.
function getStatus(now = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', {
      timeZone,
      weekday: 'short',
      hour: 'numeric',
      hourCycle: 'h23',
    })
      .formatToParts(now)
      .map((p) => [p.type, p.value]),
  )
  const day = DAYS.indexOf(parts.weekday)
  const hour = Number(parts.hour)

  if (day !== closedDay && hour >= opensAt && hour < closesAt)
    return { open: true, text: `Open now, until ${hour12(closesAt)}` }
  if (day !== closedDay && hour < opensAt)
    return { open: false, text: `Closed now, opens today at ${hour12(opensAt)}` }

  const tomorrow = (day + 1) % 7
  const next = tomorrow === closedDay ? (tomorrow + 1) % 7 : tomorrow
  return { open: false, text: `Closed now, opens ${DAYS[next]} at ${hour12(opensAt)}` }
}

export default function OpenStatus() {
  const { open, text } = getStatus()
  return (
    <p className="flex items-center gap-2.5 font-semibold">
      <span
        className={cn('size-2.5 rounded-full', open ? 'bg-green-400' : 'bg-gold')}
        aria-hidden="true"
      />
      {text}
    </p>
  )
}
