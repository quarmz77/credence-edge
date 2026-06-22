import { useState, useMemo } from 'react'

/**
 * Client-side pagination hook.
 * @param {Array}  items      - full dataset
 * @param {number} perPage    - items per page (default 10)
 *
 * Usage:
 *   const { page, totalPages, paginated, next, prev, goTo } = usePagination(projects, 6)
 */
const usePagination = (items = [], perPage = 10) => {
  const [page, setPage] = useState(1)

  const totalPages = Math.max(1, Math.ceil(items.length / perPage))

  const paginated = useMemo(() => {
    const start = (page - 1) * perPage
    return items.slice(start, start + perPage)
  }, [items, page, perPage])

  const next  = () => setPage(p => Math.min(p + 1, totalPages))
  const prev  = () => setPage(p => Math.max(p - 1, 1))
  const goTo  = (n) => setPage(Math.max(1, Math.min(n, totalPages)))
  const reset = () => setPage(1)

  return {
    page,
    totalPages,
    paginated,
    next,
    prev,
    goTo,
    reset,
    hasNext: page < totalPages,
    hasPrev: page > 1,
    from: (page - 1) * perPage + 1,
    to:   Math.min(page * perPage, items.length),
    total: items.length,
  }
}

export default usePagination
