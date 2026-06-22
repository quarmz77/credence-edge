import { useState, useEffect, useCallback } from 'react'
import { local } from '@/lib/storage'

/**
 * Like useState but persists to localStorage.
 * @param {string} key
 * @param {*}      initialValue
 *
 * Usage:
 *   const [theme, setTheme] = useLocalStorage('credify_theme', 'light')
 */
const useLocalStorage = (key, initialValue) => {
  const [value, setValue] = useState(() => {
    const stored = local.get(key)
    return stored !== null ? stored : initialValue
  })

  useEffect(() => {
    local.set(key, value)
  }, [key, value])

  const remove = useCallback(() => {
    local.remove(key)
    setValue(initialValue)
  }, [key, initialValue])

  return [value, setValue, remove]
}

export default useLocalStorage
