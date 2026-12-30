import { Route, Routes } from 'react-router-dom'
import AuthLayout from '@/layouts/AuthLayout'
import PageLayout from '@/layouts/PageLayout'
import { ROUTES } from '@/config/routes'
import AboutPage from '@/pages/about/AboutPage'
import LoginPage from '@/pages/auth/LoginPage'
import RegisterPage from '@/pages/auth/RegisterPage'
import BookDetailsPage from '@/pages/bookDetails/BookDetailsPage'
import CatalogPage from '@/pages/catalog/CatalogPage'
import CategoriesPage from '@/pages/categories/CategoriesPage'
import ContactPage from '@/pages/contact/ContactPage'
import EbooksPage from '@/pages/ebooks/EbooksPage'
import FaqPage from '@/pages/faq/FaqPage'
import GuidePage from '@/pages/guide/GuidePage'
import HomePage from '@/pages/home/HomePage'
import NewArrivalsPage from '@/pages/newArrivals/NewArrivalsPage'
import NotFoundPage from '@/pages/notFound/NotFoundPage'
import RulesPage from '@/pages/rules/RulesPage'
import UiKitPage from '@/pages/uiKit/UiKitPage'

// OWNER: team lead only. A new page = one import + one <Route> line.
export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<PageLayout />}>
        <Route path={ROUTES.home} element={<HomePage />} />
        <Route path={ROUTES.catalog} element={<CatalogPage />} />
        <Route path={ROUTES.bookDetails} element={<BookDetailsPage />} />
        <Route path={ROUTES.categories} element={<CategoriesPage />} />
        <Route path={ROUTES.newArrivals} element={<NewArrivalsPage />} />
        <Route path={ROUTES.ebooks} element={<EbooksPage />} />
        <Route path={ROUTES.about} element={<AboutPage />} />
        <Route path={ROUTES.contact} element={<ContactPage />} />
        <Route path={ROUTES.faq} element={<FaqPage />} />
        <Route path={ROUTES.rules} element={<RulesPage />} />
        <Route path={ROUTES.uiKit} element={<UiKitPage />} />
        <Route path={ROUTES.guide} element={<GuidePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
      <Route element={<AuthLayout />}>
        <Route path={ROUTES.login} element={<LoginPage />} />
        <Route path={ROUTES.register} element={<RegisterPage />} />
      </Route>
    </Routes>
  )
}
