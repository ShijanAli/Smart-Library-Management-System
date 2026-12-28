import { useState } from 'react'
import { validate } from '@/utils/validators'

// One hook for every form page.
//   const form = useForm({ email: '', password: '' }, RULES, (values, { reset }) => { ... })
//   <form onSubmit={form.handleSubmit} noValidate>
//     <Input name="email" value={form.values.email} onChange={form.handleChange} />
//     error={form.errors.email}
export function useForm(initialValues, rules, onValid) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})

  const handleChange = (event) => {
    const { name, type, value, checked } = event.target
    setValues((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }))
    // Clear the message of the field the user is fixing.
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  const reset = () => {
    setValues(initialValues)
    setErrors({})
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const found = validate(values, rules)
    setErrors(found)
    if (Object.keys(found).length === 0) onValid(values, { reset })
  }

  return { values, errors, handleChange, handleSubmit, reset }
}
