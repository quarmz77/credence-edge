/**
 * String utility helpers used across the app.
 */

/**
 * Capitalize the first letter of a string.
 * @param {string} str
 * @returns {string}
 */
export const capitalize = (str = '') =>
  str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()

/**
 * Title-case a string (capitalize each word).
 * @param {string} str
 * @returns {string}
 */
export const titleCase = (str = '') =>
  str.replace(/\w\S*/g, w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())

/**
 * Truncate a string to a max length, adding ellipsis.
 * @param {string} str
 * @param {number} max
 * @returns {string}
 */
export const truncate = (str = '', max = 100) =>
  str.length > max ? str.slice(0, max).trim() + '…' : str

/**
 * Get initials from a full name (up to 2 characters).
 * @param {string} name
 * @returns {string}
 */
export const getInitials = (name = '') => {
  const parts = name.trim().split(' ').filter(Boolean)
  if (parts.length === 0) return ''
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

/**
 * Slugify a string for use in URLs.
 * @param {string} str
 * @returns {string}
 */
export const slugify = (str = '') =>
  str
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')

/**
 * Pluralize a word based on count.
 * @param {number} count
 * @param {string} singular
 * @param {string} [plural]
 * @returns {string}
 */
export const pluralize = (count, singular, plural) =>
  count === 1 ? singular : (plural || singular + 's')

/**
 * Strip HTML tags from a string.
 * @param {string} html
 * @returns {string}
 */
export const stripHtml = (html = '') =>
  html.replace(/<[^>]*>/g, '')

/**
 * Generate a random alphanumeric ID.
 * @param {number} [length=8]
 * @returns {string}
 */
export const randomId = (length = 8) =>
  Math.random().toString(36).substring(2, 2 + length).toUpperCase()

/**
 * Check if a string contains another string (case-insensitive).
 * @param {string} str
 * @param {string} query
 * @returns {boolean}
 */
export const containsInsensitive = (str = '', query = '') =>
  str.toLowerCase().includes(query.toLowerCase())

/**
 * Mask an email address for privacy display.
 * e.g. "annastasia@gmail.com" → "ann***@gmail.com"
 * @param {string} email
 * @returns {string}
 */
export const maskEmail = (email = '') => {
  const [local, domain] = email.split('@')
  if (!domain) return email
  const visible = local.slice(0, 3)
  return `${visible}***@${domain}`
}

/**
 * Mask a phone number.
 * e.g. "0244123456" → "024***456"
 * @param {string} phone
 * @returns {string}
 */
export const maskPhone = (phone = '') => {
  if (phone.length < 7) return phone
  return phone.slice(0, 3) + '***' + phone.slice(-3)
}
