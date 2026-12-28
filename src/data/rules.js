// Same values as the "library_settings" table. One place to change them.
export const LIBRARY_RULES = [
  {
    id: 'limit',
    icon: 'Library',
    title: 'Borrowing limit',
    value: '3 books',
    note: 'Faculty members: 10 books',
  },
  {
    id: 'period',
    icon: 'CalendarDays',
    title: 'Loan period',
    value: '14 days',
    note: 'Counted from the issue date',
  },
  {
    id: 'renew',
    icon: 'RefreshCw',
    title: 'Renewals',
    value: '2 times',
    note: 'Only if nobody is waiting',
  },
  {
    id: 'fine',
    icon: 'Banknote',
    title: 'Late fine',
    value: '5 BDT / day',
    note: 'For each overdue book',
  },
  {
    id: 'hold',
    icon: 'Clock',
    title: 'Reservation hold',
    value: '48 hours',
    note: 'After a copy is returned',
  },
  {
    id: 'ebook',
    icon: 'Tablet',
    title: 'E-book access',
    value: '7 days',
    note: 'Per request',
  },
]

export const FINE_RATE_BDT = 5
