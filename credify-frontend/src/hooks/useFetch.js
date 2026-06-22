import { useState, useEffect, useCallback } from 'react'

const useFetch = (fetchFn, deps = [], immediate = true) => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(immediate)
  const [error, setError] = useState(null)

  const execute = useCallback(async (...args) => {
    setLoading(true)
    setError(null)
    try {
      const result = await fetchFn(...args)
      setData(result?.data ?? result)
      return result
    } catch (err) {
      setError(err?.response?.data?.message || err.message || 'Something went wrong')
      throw err
    } finally {
      setLoading(false)
    }
  }, deps)

  useEffect(() => {
    if (immediate) execute()
  }, [execute])

  return { data, loading, error, refetch: execute }
}

export default useFetch
