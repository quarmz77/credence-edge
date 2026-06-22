import { useState, useMemo } from 'react'
import { sortBy } from '@/utils/array'

/**
 * Sorting hook for arrays of objects.
 *
 * Usage:
 *   const { sortKey, sortOrder, toggleSort, sorted } = useSort(projects, 'title', 'asc')
 *   <th onClick={() => toggleSort('title')}>Title</th>
 */
const useSort = (items = [], defaultKey = '', defaultOrder = 'asc') => {
  const [sortKey, setSortKey]     = useState(defaultKey)
  const [sortOrder, setSortOrder] = useState(defaultOrder)

  const sorted = useMemo(() => {
    if (!sortKey) return items
    return sortBy(items, sortKey, sortOrder)
  }, [items, sortKey, sortOrder])

  const toggleSort = (key) => {
    if (key === sortKey) {
      setSortOrder(o => (o === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortOrder('asc')
    }
  }

  const setSort = (key, order = 'asc') => {
    setSortKey(key)
    setSortOrder(order)
  }

  const resetSort = () => {
    setSortKey(defaultKey)
    setSortOrder(defaultOrder)
  }

  /** Returns 'asc' | 'desc' | null for a given key (for UI indicators) */
  const getSortIndicator = (key) => {
    if (key !== sortKey) return null
    return sortOrder
  }

  return {
    sortKey,
    sortOrder,
    sorted,
    toggleSort,
    setSort,
    resetSort,
    getSortIndicator,
  }
}

export default useSort
