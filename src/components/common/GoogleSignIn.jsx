import { useState } from 'react'
import { Button } from '@/components/ui'

// Official 4-color Google "G". It receives className so Button can size it like any icon.
function GoogleLogo({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.52 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.46a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.58-5.17 3.58-8.81z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.96-1.07 7.94-2.92l-3.88-3c-1.08.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.94H1.28v3.1A12 12 0 0 0 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.29 14.29a7.2 7.2 0 0 1 0-4.58v-3.1H1.28a12 12 0 0 0 0 10.78l4.01-3.1z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.43-3.43C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.61l4.01 3.1C6.23 6.86 8.88 4.75 12 4.75z"
      />
    </svg>
  )
}

// "Continue with Google" button + an "or" line, for the top of the Login and Register forms.
//   <GoogleSignIn label="Sign up with Google" />
// Demo only: there is no backend yet, so a click just shows a short note.
export default function GoogleSignIn({ label = 'Continue with Google' }) {
  const [clicked, setClicked] = useState(false)

  return (
    <div className="mb-6">
      <Button
        variant="outline"
        size="lg"
        fullWidth
        icon={GoogleLogo}
        onClick={() => setClicked(true)}
        className="[&>svg]:size-5"
      >
        {label}
      </Button>
      {clicked && (
        <p role="status" className="text-muted mt-2 text-center text-sm">
          Google sign-in will work when the backend is connected.
        </p>
      )}
      <div className="text-muted mt-6 flex items-center gap-3 text-xs font-semibold tracking-wider uppercase">
        <span className="bg-line h-px flex-1" />
        or use your email
        <span className="bg-line h-px flex-1" />
      </div>
    </div>
  )
}
