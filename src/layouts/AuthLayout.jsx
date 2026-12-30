import { Outlet } from 'react-router-dom'
import { Logo } from '@/components/layout'
import { SITE } from '@/config/site'

// Split screen for Login and Register: brand panel on the left, form on the right.
export default function AuthLayout() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <aside className="bg-brand relative hidden overflow-hidden p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div
          className="bg-accent/50 pointer-events-none absolute -right-24 -bottom-24 size-96 rounded-full blur-3xl"
          aria-hidden="true"
        />
        <Logo light />
        <div className="relative">
          <h2 className="max-w-md text-4xl leading-tight font-bold">{SITE.tagline}</h2>
          <p className="mt-4 max-w-md text-white/75">
            Borrow books, reserve titles, read e-books and pay fines online with your{' '}
            {SITE.university} account.
          </p>
        </div>
        <p className="relative text-sm text-white/60">
          © {SITE.year} {SITE.name}
        </p>
      </aside>
      <main className="flex flex-col justify-center px-4 py-10 sm:px-10">
        <Logo className="mb-8 lg:hidden" />
        <div className="mx-auto w-full max-w-md">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
