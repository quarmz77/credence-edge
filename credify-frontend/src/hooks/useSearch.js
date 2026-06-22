import { useState, useMemo } from 'react'
import { filterByQuery } from '@/utils/array'
import useDebounce from './useDebounce'

/**
 * Reusable search hook with debounce.
 * @param {Array}    items    - full dataset to search
 * @param {string[]} keys     - object keys to search across
 * @param {number}   [delay]  - debounce ms
 *
 * Usage:
 *   const { query, setQuery, results, isSearching } = useSearch(projects, ['title','skill','company'])
 */
const useSearch = (items = [], keys = [], delay = 300) => {
  const [query, setQuery] = useState('')
  const debounced         = useDebounce(query, delay)

  const results = useMemo(() => {
    if (!debounced.trim()) return items
    return filterByQuery(items, debounced, keys)
  }, [items, debounced, keys])

  return {
    query,
    setQuery,
    results,
    isSearching: debounced.trim().length > 0,
    resultCount: results.length,
    clear: () => setQuery(''),
  }
}

export default useSearch
