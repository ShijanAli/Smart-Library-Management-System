import { AuthCard } from '@/components/common'
import { Button } from '@/components/ui'
import { ROUTES } from '@/config/routes'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export default function LoginPage() {
  useDocumentTitle('Log in')
  return (
    <AuthCard
      title="Welcome back"
      subtitle="Log in to borrow and manage your books."
      footerText="New to Smart Library?"
      footerLink={{ label: 'Create an account', to: ROUTES.register }}
    >
      {/* TODO: FormField + Input (email, password), "Forgot password?" link, submit Button */}
      <Button fullWidth disabled>
        Login form coming soon
      </Button>
    </AuthCard>
  )
}
