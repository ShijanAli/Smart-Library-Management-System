import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { ROUTES } from '@/config/routes'
import { NAV_LINKS } from '@/config/site'
import { Button, Container } from '@/components/ui'
import { cn } from '@/utils/cn'
import Logo from './Logo'

const linkClass = ({ isActive }) =>
  cn(
    'rounded-lg px-3 py-2 text-sm font-medium transition-colors',
    isActive ? 'bg-tint text-brand' : 'text-muted hover:text-ink',
  )

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="border-line sticky top-0 z-40 border-b bg-white/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === ROUTES.home}
              className={linkClass}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Button to={ROUTES.login} variant="ghost" size="sm">
            Log in
          </Button>
          <Button to={ROUTES.register} size="sm">
            Register
          </Button>
        </div>

        <button
          type="button"
          className="hover:bg-tint grid size-10 place-items-center rounded-lg lg:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </Container>

      {open && (
        <nav aria-label="Mobile" className="border-line border-t bg-white lg:hidden">
          <Container className="flex flex-col gap-1 py-3">
            {NAV_LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === ROUTES.home}
                className={linkClass}
                onClick={close}
              >
                {l.label}
              </NavLink>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2">
              <Button to={ROUTES.login} variant="outline" onClick={close}>
                Log in
              </Button>
              <Button to={ROUTES.register} onClick={close}>
                Register
              </Button>
            </div>
          </Container>
        </nav>
      )}
    </header>
  )
}
