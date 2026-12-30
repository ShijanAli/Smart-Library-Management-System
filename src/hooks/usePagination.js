import { useState } from 'react'

// const { pageItems, page, setPage, totalPages } = usePagination(results, 8)
// The page goes back to 1 when `resetKey` changes. By default that is the list length; pass
// your own key (e.g. the filters as text) when a new search can have the same length.
export function usePagination(items, pageSize = 8, resetKey = items.length) {
  // The page is remembered together with the key, so no effect is needed.
  const [state, setState] = useState({ page: 1, key: resetKey })
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize))
  const page = state.key === resetKey ? Math.min(state.page, totalPages) : 1

  const setPage = (next) => setState({ page: next, key: resetKey })
  const pageItems = items.slice((page - 1) * pageSize, page * pageSize)
  return { page, setPage, totalPages, pageItems }
}
