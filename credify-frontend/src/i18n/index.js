/**
 * i18n entry point.
 * Currently ships English only. To add Twi (Ghana), French, etc.:
 *   1. Create src/i18n/tw.js (copy en.js, translate values)
 *   2. Add it to LOCALES below
 *   3. Persist preference with useLocalStorage('credify_locale', 'en')
 */

import en from './en'

export const LOCALES = { en }

export const DEFAULT_LOCALE = 'en'

/**
 * Get a nested string by dot-path.
 * @param {string} path  e.g. 'auth.login.title'
 * @param {string} [locale]
 * @returns {string}
 *
 * Usage:
 *   import { t } from '@/i18n'
 *   t('auth.login.title')  // → 'Welcome back'
 */
export const t = (path, locale = DEFAULT_LOCALE) => {
  const strings = LOCALES[locale] || LOCALES[DEFAULT_LOCALE]
  return path.split('.').reduce((obj, key) => obj?.[key], strings) ?? path
}

export default en
