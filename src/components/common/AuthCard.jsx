import { Link } from 'react-router-dom'

// Heading + form area + "switch to the other page" line, shared by Login and Register.
//   <AuthCard title="Welcome back" subtitle="..." footerText="No account?" footerLink={{ label: 'Register', to: ROUTES.register }}>
export default function AuthCard({ title, subtitle, footerText, footerLink, children }) {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
      {subtitle && <p className="text-muted mt-2">{subtitle}</p>}
      <div className="mt-8">{children}</div>
      {footerLink && (
        <p className="text-muted mt-6 text-center text-sm">
          {footerText}{' '}
          <Link to={footerLink.to} className="text-brand font-semibold hover:underline">
            {footerLink.label}
          </Link>
        </p>
      )}
    </div>
  )
}
