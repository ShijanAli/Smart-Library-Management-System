// Single source of truth for every URL in the app.
// Use ROUTES.catalog / bookPath(id) everywhere - never type '/catalog' by hand.
export const ROUTES = {
  home: '/',
  catalog: '/catalog',
  bookDetails: '/catalog/:bookId',
  categories: '/categories',
  newArrivals: '/new-arrivals',
  ebooks: '/ebooks',
  about: '/about',
  contact: '/contact',
  faq: '/faq',
  rules: '/rules',
  login: '/login',
  register: '/register',
  uiKit: '/ui-kit',
  guide: '/guide',
}

export const bookPath = (bookId) => `/catalog/${bookId}`
export const catalogByCategoryPath = (categoryId) => `/catalog?category=${categoryId}`
