import { SITE } from '@/config/site'
import { LIBRARY_RULES } from '@/data/rules'

export const ruleValue = (id) => LIBRARY_RULES.find((r) => r.id === id).value
export const LOAN_DAYS = parseInt(ruleValue('period'), 10)

// The day a book must come back when it is borrowed on `from`.
export const getDueDate = (from = new Date()) =>
  new Date(from.getFullYear(), from.getMonth(), from.getDate() + LOAN_DAYS)

export const isClosedDay = (date) => date.getDay() === SITE.schedule.closedDay

export const longDate = (date) =>
  date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })
