// Tiny form validation, shared by every form (Login, Register, Contact).
// A rule is [test, message]. Rules for one field are checked in order; the first failure wins.
//   const RULES = { email: [required('Email'), EMAIL_RULE] }

export const required = (label) => [
  (value) => String(value).trim() !== '',
  `${label} is required`,
]

export const EMAIL_RULE = [
  (value) => /^\S+@\S+\.\S+$/.test(String(value).trim()),
  'Enter a valid email address',
]

export const minLength = (min, label) => [
  (value) => String(value).length >= min,
  `${label} must be at least ${min} characters`,
]

// Returns { field: 'first error message' } - an empty object means the form is valid.
export function validate(values, rules) {
  const errors = {}
  for (const [field, fieldRules] of Object.entries(rules)) {
    const failed = fieldRules.find(([test]) => !test(values[field], values))
    if (failed) errors[field] = failed[1]
  }
  return errors
}
