import { CheckCircle2, IdCard, Lock, Mail, User } from 'lucide-react'
import { useState } from 'react'
import { AuthCard, GoogleSignIn } from '@/components/common'
import { Button, Checkbox, FormField, Input, Select } from '@/components/ui'
import { ROUTES } from '@/config/routes'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { useForm } from '@/hooks/useForm'
import { EMAIL_RULE, minLength, required } from '@/utils/validators'

const DEPARTMENTS = ['CSE', 'EEE', 'BBA', 'English', 'Law', 'Pharmacy'].map((name) => ({
  value: name,
  label: name,
}))

const RULES = {
  name: [required('Full name')],
  universityId: [required('University ID')],
  department: [required('Department')],
  email: [required('Email'), EMAIL_RULE],
  password: [required('Password'), minLength(8, 'Password')],
  confirm: [[(value, all) => value === all.password, 'Passwords do not match']],
  terms: [[Boolean, 'Please accept the library rules']],
}

const INITIAL = {
  name: '',
  universityId: '',
  department: '',
  email: '',
  password: '',
  confirm: '',
  terms: false,
}

export default function RegisterPage() {
  useDocumentTitle('Register')
  const [done, setDone] = useState(false)

  // Demo only: no server yet. A valid form shows a success note instead of creating an account.
  const form = useForm(INITIAL, RULES, () => setDone(true))

  // Small helper so each text field below stays short and the same.
  const field = (name, label, props) => (
    <FormField label={label} required error={form.errors[name]}>
      {(p) => (
        <Input
          {...p}
          name={name}
          value={form.values[name]}
          onChange={form.handleChange}
          {...props}
        />
      )}
    </FormField>
  )

  return (
    <AuthCard
      title="Create your account"
      subtitle="Use your university ID to join the library."
      footerText="Already have an account?"
      footerLink={{ label: 'Log in', to: ROUTES.login }}
    >
      {done && (
        <p
          role="status"
          className="text-success mb-5 flex items-center gap-2 rounded-xl bg-green-50 px-4 py-3 text-sm font-medium"
        >
          <CheckCircle2 className="size-5 shrink-0" aria-hidden="true" />
          Form is valid. Accounts will be created when the backend is connected.
        </p>
      )}

      <GoogleSignIn label="Sign up with Google" />

      <form onSubmit={form.handleSubmit} noValidate className="space-y-5">
        {field('name', 'Full name', {
          icon: User,
          placeholder: 'Your full name',
          autoComplete: 'name',
        })}
        <div className="grid gap-5 sm:grid-cols-2">
          {field('universityId', 'University ID', {
            icon: IdCard,
            placeholder: '2024000010129',
          })}
          <FormField label="Department" required error={form.errors.department}>
            {(p) => (
              <Select
                {...p}
                name="department"
                options={DEPARTMENTS}
                placeholder="Choose"
                value={form.values.department}
                onChange={form.handleChange}
              />
            )}
          </FormField>
        </div>
        {field('email', 'Email', {
          type: 'email',
          icon: Mail,
          placeholder: 'you@seu.edu.bd',
          autoComplete: 'email',
        })}
        <div className="grid gap-5 sm:grid-cols-2">
          {field('password', 'Password', {
            type: 'password',
            icon: Lock,
            placeholder: 'At least 8 characters',
            autoComplete: 'new-password',
          })}
          {field('confirm', 'Confirm password', {
            type: 'password',
            icon: Lock,
            placeholder: 'Repeat password',
            autoComplete: 'new-password',
          })}
        </div>
        <div>
          <Checkbox
            name="terms"
            label="I have read and accept the library rules"
            checked={form.values.terms}
            onChange={form.handleChange}
          />
          {form.errors.terms && (
            <p className="text-danger mt-1.5 text-sm">{form.errors.terms}</p>
          )}
        </div>
        <Button type="submit" size="lg" fullWidth>
          Create account
        </Button>
      </form>
    </AuthCard>
  )
}
