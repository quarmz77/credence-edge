import { notify } from '@/lib/toast'

/**
 * Copy text to clipboard with a toast notification.
 * Falls back to execCommand for older browsers.
 * @param {string} text
 * @param {string} [message]  - Custom success message
 */
export const copyToClipboard = async (text, message) => {
  if (!text) return false

  try {
    await navigator.clipboard.writeText(String(text))
    notify.copyToClipboard()
    return true
  } catch {
    // Fallback
    const el = document.createElement('textarea')
    el.value = String(text)
    el.style.cssText = 'position:fixed;opacity:0;pointer-events:none'
    document.body.appendChild(el)
    el.focus()
    el.select()
    const success = document.execCommand('copy')
    document.body.removeChild(el)
    if (success) notify.copyToClipboard()
    else notify.error('Could not copy to clipboard.')
    return success
  }
}

/**
 * Copy a certificate ID to clipboard with a formatted message.
 * @param {string} certId
 */
export const copyCertId = (certId) =>
  copyToClipboard(certId, `Certificate ID ${certId} copied!`)

/**
 * Share via Web Share API (mobile), falling back to clipboard.
 * @param {{ title, text, url }} shareData
 */
export const share = async (shareData) => {
  if (navigator.share) {
    try {
      await navigator.share(shareData)
      return true
    } catch {
      // User cancelled or share failed — fall through
    }
  }
  // Fallback: copy URL
  if (shareData.url) {
    await copyToClipboard(shareData.url, 'Link copied to clipboard!')
  }
  return false
}
