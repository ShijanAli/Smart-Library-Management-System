import { Link } from 'react-router-dom'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { FOOTER_GROUPS, SITE } from '@/config/site'
import { Container } from '@/components/ui'
import Logo from './Logo'

const CONTACT = [
  { icon: MapPin, text: SITE.address },
  { icon: Phone, text: SITE.phone },
  { icon: Mail, text: SITE.email },
  { icon: Clock, text: SITE.hours },
]

export default function Footer() {
  return (
    <footer className="bg-ink text-white/75">
      <Container className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Logo light />
          <p className="mt-4 max-w-sm text-sm">
            {SITE.tagline}. A project of {SITE.university}.
          </p>
          <ul className="mt-5 space-y-2 text-sm">
            {CONTACT.map(({ icon: I, text }) => (
              <li key={text} className="flex items-start gap-2.5">
                <I className="text-gold mt-0.5 size-4 shrink-0" aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>
        </div>
        {FOOTER_GROUPS.map((group) => (
          <div key={group.title}>
            <h3 className="mb-4 text-sm font-semibold text-white">{group.title}</h3>
            <ul className="space-y-2.5 text-sm">
              {group.links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
      <div className="border-t border-white/10 py-5 text-center text-sm">
        © {SITE.year} {SITE.name} · Group 01 · CSE 346.2 · {SITE.university}
      </div>
    </footer>
  )
}
