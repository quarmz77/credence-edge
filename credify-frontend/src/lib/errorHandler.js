import toast from 'react-hot-toast'

/**
 * Extract a human-readable error message from any error shape.
 * @param {unknown} error
 * @returns {string}
 */
export const getErrorMessage = (error) => {
  if (!error) return 'An unknown error occurred.'

  // Axios error
  if (error?.response?.data?.message) return error.response.data.message
  if (error?.response?.data?.error)   return error.response.data.error

  // Validation errors array
  if (error?.response?.data?.errors) {
    const errs = error.response.data.errors
    if (Array.isArray(errs)) return errs[0]?.message || errs[0] || 'Validation error.'
    if (typeof errs === 'object') return Object.values(errs)[0] || 'Validation error.'
  }

  // Standard JS error
  if (error?.message) return error.message

  // String
  if (typeof error === 'string') return error

  return 'Something went wrong. Please try again.'
}

/**
 * Show a toast and optionally log the error.
 * @param {unknown} error
 * @param {string}  [fallback]
 */
export const handleError = (error, fallback) => {
  const message = fallback || getErrorMessage(error)
  toast.error(message)
  if (import.meta.env.DEV) {
    console.error('[Credify Error]', error)
  }
}

/**
 * Higher-order function — wraps an async fn, catches errors and shows toast.
 * @param {Function} fn
 * @param {string}   [fallback]
 * @returns {Function}
 */
export const withErrorHandler = (fn, fallback) => async (...args) => {
  try {
    return await fn(...args)
  } catch (error) {
    handleError(error, fallback)
    throw error
  }
}

/**
 * HTTP status code → user-friendly message map.
 */
export const HTTP_ERRORS = {
  400: 'Bad request. Please check your input.',
  401: 'Your session has expired. Please sign in again.',
  403: 'You do not have permission to do that.',
  404: 'The requested resource was not found.',
  409: 'A conflict occurred. This may already exist.',
  422: 'Validation failed. Please check your input.',
  429: 'Too many requests. Please slow down.',
  500: 'Server error. Our team has been notified.',
  502: 'Service temporarily unavailable.',
  503: 'Service is under maintenance. Try again shortly.',
}
