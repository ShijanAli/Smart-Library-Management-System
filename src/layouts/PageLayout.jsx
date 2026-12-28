import { Outlet } from 'react-router-dom'
import { Footer, Navbar, ScrollToTop } from '@/components/layout'

// Wraps every normal page: Navbar on top, Footer at the bottom, page in the middle.
export default function PageLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
