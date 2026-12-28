import { useState } from 'react'

// const { pageItems, page, setPage, totalPages } = usePagination(results, 8)
export function usePagination(items, pageSize = 8) {
  // The page is remembered together with the list length, so a new search
  // (different length) automatically goes back to page 1 - no effect needed.
  const [state, setState] = useState({ page: 1, size: items.length })
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize))
  const page = state.size === items.length ? Math.min(state.page, totalPages) : 1

  const setPage = (next) => setState({ page: next, size: items.length })
  const pageItems = items.slice((page - 1) * pageSize, page * pageSize)
  return { page, setPage, totalPages, pageItems }
}
