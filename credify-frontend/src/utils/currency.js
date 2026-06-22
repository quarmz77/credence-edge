import config from '@/config'

/**
 * Format a number as GHS currency.
 * @param {number} amount
 * @param {boolean} [symbol=true]  - include GHS symbol
 * @returns {string}
 */
export const formatCurrency = (amount, symbol = true) => {
  const formatted = Number(amount).toFixed(2)
  return symbol ? `GHS ${formatted}` : formatted
}

/**
 * Format certificate price from config.
 * @returns {string}  e.g. "GHS 20"
 */
export const certPrice = () =>
  `${config.payment.currency} ${config.payment.certificatePrice}`

/**
 * Parse a GHS string back to a number.
 * @param {string} str  e.g. "GHS 20.00"
 * @returns {number}
 */
export const parseCurrency = (str = '') =>
  parseFloat(str.replace(/[^0-9.]/g, '')) || 0

/**
 * Convert GHS to pesewas (smallest unit for Paystack).
 * @param {number} ghs
 * @returns {number}
 */
export const ghsToPesewas = (ghs) => Math.round(ghs * 100)

/**
 * Convert pesewas back to GHS.
 * @param {number} pesewas
 * @returns {number}
 */
export const pesewasToGhs = (pesewas) => pesewas / 100
