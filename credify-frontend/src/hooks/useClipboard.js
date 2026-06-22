import { useState, useCallback } from 'react'
import { notify } from '@/lib/toast'

/**
 * Copy text to clipboard with feedback state.
 * @param {number} [resetDelay] - ms before `copied` resets to false (default 2000)
 *
 * Usage:
 *   const { copy, copied } = useClipboard()
 *   <button onClick={() => copy(certId)}>{copied ? 'Copied!' : 'Copy ID'}</button>
 */
const useClipboard = (resetDelay = 2000) => {
  const [copied, setCopied] = useState(false)

  const copy = useCallback(async (text) => {
    if (!text) return
    try {
      await navigator.clipboard.writeText(String(text))
      setCopied(true)
      notify.copyToClipboard()
      setTimeout(() => setCopied(false), resetDelay)
    } catch {
      // Fallback for older browsers
      const el = document.createElement('textarea')
      el.value = String(text)
      el.style.position = 'fixed'
      el.style.opacity = '0'
      document.body.appendChild(el)
      el.focus()
      el.select()
      try {
        document.execCommand('copy')
        setCopied(true)
        notify.copyToClipboard()
        setTimeout(() => setCopied(false), resetDelay)
      } catch {
        notify.error('Could not copy to clipboard.')
      }
      document.body.removeChild(el)
    }
  }, [resetDelay])

  return { copy, copied }
}

export default useClipboard
