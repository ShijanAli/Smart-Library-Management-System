import { ROUTES } from '@/config/routes'

export const SITE = {
  name: 'Smart Library',
  tagline: 'Find, borrow and read - all in one place',
  university: 'Southeast University',
  email: 'library@seu.edu.bd',
  phone: '+880 2 0000 0000',
  address: 'Library Building, Southeast University, Dhaka, Bangladesh',
  year: new Date().getFullYear(),
  hours: 'Sat - Thu, 9:00 AM - 8:00 PM',
  // The same hours as numbers, for the live "Open now" line. closedDay: 0 = Sunday ... 5 = Friday.
  schedule: { closedDay: 5, opensAt: 9, closesAt: 20, timeZone: 'Asia/Dhaka' },
}

// Navbar AND Footer both read from here, so adding a page = one line.
export const NAV_LINKS = [
  { label: 'Home', to: ROUTES.home },
  { label: 'Catalog', to: ROUTES.catalog },
  { label: 'Categories', to: ROUTES.categories },
  { label: 'New Arrivals', to: ROUTES.newArrivals },
  { label: 'E-Books', to: ROUTES.ebooks },
  { label: 'About', to: ROUTES.about },
]

export const FOOTER_GROUPS = [
  {
    title: 'Explore',
    links: [
      { label: 'Catalog', to: ROUTES.catalog },
      { label: 'Categories', to: ROUTES.categories },
      { label: 'New Arrivals', to: ROUTES.newArrivals },
      { label: 'E-Books', to: ROUTES.ebooks },
    ],
  },
  {
    title: 'Help',
    links: [
      { label: 'Library Rules', to: ROUTES.rules },
      { label: 'FAQ', to: ROUTES.faq },
      { label: 'Contact Us', to: ROUTES.contact },
      { label: 'About Us', to: ROUTES.about },
    ],
  },
  {
    title: 'Account',
    links: [
      { label: 'Log In', to: ROUTES.login },
      { label: 'Register', to: ROUTES.register },
    ],
  },
]
