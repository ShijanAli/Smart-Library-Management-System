import { useEffect } from 'react'
import { SITE } from '@/config/site'

// Call once at the top of every page: useDocumentTitle('Catalog')
export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE.name}` : SITE.name
  }, [title])
}
