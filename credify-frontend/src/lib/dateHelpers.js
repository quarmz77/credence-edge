/**
 * Extended date helpers beyond src/utils/formatDate.js
 * Avoids a heavy library like date-fns for simple use cases.
 */

/**
 * Returns true if date is within the last N days.
 * @param {string|Date} date
 * @param {number} days
 */
export const isWithinDays = (date, days) => {
  const d = new Date(date)
  const now = new Date()
  return (now - d) / (1000 * 60 * 60 * 24) <= days
}

/**
 * Returns a human-friendly relative string.
 * e.g. "just now", "3 hours ago", "yesterday", "Apr 12"
 * @param {string|Date} date
 */
export const relativeTime = (date) => {
  const d = new Date(date)
  const now = new Date()
  const diffSec = Math.floor((now - d) / 1000)

  if (diffSec < 60)    return 'just now'
  if (diffSec < 3600)  return `${Math.floor(diffSec / 60)}m ago`
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`
  if (diffSec < 172800) return 'yesterday'
  if (diffSec < 2592000) return `${Math.floor(diffSec / 86400)}d ago`

  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
}

/**
 * Format as "12 Apr 2025"
 */
export const longDate = (date) =>
  new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

/**
 * Format as "Apr 2025"
 */
export const monthYear = (date) =>
  new Date(date).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })

/**
 * Returns current year as number.
 */
export const currentYear = () => new Date().getFullYear()

/**
 * Returns today's date formatted as "Mon, 12 Apr 2025"
 */
export const todayFormatted = () =>
  new Date().toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })

/**
 * Adds N days to a date and returns a new Date.
 */
export const addDays = (date, days) => {
  const d = new Date(date)
  d.setDate(d.getDate() + days)
  return d
}

/**
 * Get deadline string from duration string.
 * e.g. "2 weeks" → "Due: 26 Apr 2025"
 * @param {string} duration  e.g. "2 weeks", "1 week", "3 weeks"
 * @param {string|Date} [from]  start date, defaults to now
 */
export const deadlineFromDuration = (duration, from = new Date()) => {
  const match = duration.match(/(\d+)\s*(day|week|month)/i)
  if (!match) return null

  const amount = parseInt(match[1])
  const unit   = match[2].toLowerCase()
  const d      = new Date(from)

  if (unit === 'day')   d.setDate(d.getDate() + amount)
  if (unit === 'week')  d.setDate(d.getDate() + amount * 7)
  if (unit === 'month') d.setMonth(d.getMonth() + amount)

  return longDate(d)
}
