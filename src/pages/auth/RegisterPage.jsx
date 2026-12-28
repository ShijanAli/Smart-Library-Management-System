import { AuthCard } from '@/components/common'
import { Button } from '@/components/ui'
import { ROUTES } from '@/config/routes'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export default function RegisterPage() {
  useDocumentTitle('Register')
  return (
    <AuthCard
      title="Create your account"
      subtitle="Use your university ID to join the library."
      footerText="Already have an account?"
      footerLink={{ label: 'Log in', to: ROUTES.login }}
    >
      {/* TODO: FormField + Input (name, university ID, department Select, email, password), submit Button */}
      <Button fullWidth disabled>
        Register form coming soon
      </Button>
    </AuthCard>
  )
}
