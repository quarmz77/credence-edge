import { useState, useEffect, useCallback } from 'react'

/**
 * Countdown timer hook — useful for OTP resend timers.
 * @param {number} seconds  - initial countdown seconds
 *
 * Usage:
 *   const { count, isRunning, start, reset } = useCountdown(60)
 *   <button disabled={isRunning} onClick={start}>
 *     {isRunning ? `Resend in ${count}s` : 'Resend OTP'}
 *   </button>
 */
const useCountdown = (seconds = 60) => {
  const [count, setCount]         = useState(0)
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
    if (!isRunning || count <= 0) {
      if (count <= 0) setIsRunning(false)
      return
    }
    const timer = setTimeout(() => setCount(c => c - 1), 1000)
    return () => clearTimeout(timer)
  }, [count, isRunning])

  const start = useCallback(() => {
    setCount(seconds)
    setIsRunning(true)
  }, [seconds])

  const reset = useCallback(() => {
    setCount(0)
    setIsRunning(false)
  }, [])

  const pause = useCallback(() => setIsRunning(false), [])

  return { count, isRunning, start, reset, pause }
}

export default useCountdown
