import { useState, useMemo } from 'react'

/**
 * Multi-filter hook for lists.
 * Supports filtering by one or more keys simultaneously.
 *
 * Usage:
 *   const { filters, setFilter, resetFilters, filtered } = useFilter(projects, {
 *     skill: 'All',
 *     status: 'All',
 *   })
 *
 *   setFilter('skill', 'IT')
 *   // filtered → only IT projects
 */
const useFilter = (items = [], initialFilters = {}) => {
  const [filters, setFilters] = useState(initialFilters)

  const setFilter = (key, value) =>
    setFilters(prev => ({ ...prev, [key]: value }))

  const resetFilters = () => setFilters(initialFilters)

  const filtered = useMemo(() => {
    return items.filter(item =>
      Object.entries(filters).every(([key, value]) => {
        if (!value || value === 'All') return true
        return String(item[key]).toLowerCase() === String(value).toLowerCase()
      })
    )
  }, [items, filters])

  const activeFilterCount = Object.entries(filters).filter(
    ([, v]) => v && v !== 'All'
  ).length

  return {
    filters,
    filtered,
    setFilter,
    resetFilters,
    activeFilterCount,
    hasActiveFilters: activeFilterCount > 0,
  }
}

export default useFilter
