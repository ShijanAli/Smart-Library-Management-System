import { CheckCircle2, Lock, Mail } from 'lucide-react'
import { useState } from 'react'
import { AuthCard, GoogleSignIn } from '@/components/common'
import { Button, Checkbox, FormField, Input } from '@/components/ui'
import { ROUTES } from '@/config/routes'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { useForm } from '@/hooks/useForm'
import { EMAIL_RULE, required } from '@/utils/validators'

const RULES = {
  email: [required('Email'), EMAIL_RULE],
  password: [required('Password')],
}

export default function LoginPage() {
  useDocumentTitle('Log in')
  const [done, setDone] = useState(false)

  // Demo only: no server yet. A valid form shows a success note instead of logging in.
  const form = useForm({ email: '', password: '', remember: false }, RULES, () =>
    setDone(true),
  )

  return (
    <AuthCard
      title="Welcome back"
      subtitle="Log in to borrow and manage your books."
      footerText="New to Smart Library?"
      footerLink={{ label: 'Create an account', to: ROUTES.register }}
    >
      {done && (
        <p
          role="status"
          className="text-success mb-5 flex items-center gap-2 rounded-xl bg-green-50 px-4 py-3 text-sm font-medium"
        >
          <CheckCircle2 className="size-5 shrink-0" aria-hidden="true" />
          Form is valid. Login will work when the backend is connected.
        </p>
      )}

      <GoogleSignIn label="Log in with Google" />

      <form onSubmit={form.handleSubmit} noValidate className="space-y-5">
        <FormField label="Email" required error={form.errors.email}>
          {(p) => (
            <Input
              {...p}
              name="email"
              type="email"
              icon={Mail}
              autoComplete="email"
              value={form.values.email}
              onChange={form.handleChange}
              placeholder="you@seu.edu.bd"
            />
          )}
        </FormField>
        <FormField label="Password" required error={form.errors.password}>
          {(p) => (
            <Input
              {...p}
              name="password"
              type="password"
              icon={Lock}
              autoComplete="current-password"
              value={form.values.password}
              onChange={form.handleChange}
              placeholder="Your password"
            />
          )}
        </FormField>
        <div className="flex items-center justify-between">
          <Checkbox
            name="remember"
            label="Remember me"
            checked={form.values.remember}
            onChange={form.handleChange}
          />
          <button
            type="button"
            className="text-brand text-sm font-semibold hover:underline"
          >
            Forgot password?
          </button>
        </div>
        <Button type="submit" size="lg" fullWidth>
          Log in
        </Button>
      </form>
    </AuthCard>
  )
}
