import { authStorage } from '@/lib/storage'
import config from '@/config'

/**
 * Check if the stored token is still considered valid.
 * For JWT, you'd decode and check exp. Here we do a simple
 * presence + age check using the stored timestamp.
 */
export const isTokenValid = () => {
  const token = authStorage.getToken()
  if (!token) return false

  const storedTime = localStorage.getItem('credify_token_time')
  if (!storedTime) return !!token

  const elapsed = Date.now() - parseInt(storedTime, 10)
  return elapsed < config.auth.tokenExpiry
}

/**
 * Store token with a timestamp so we can check expiry client-side.
 * @param {string} token
 */
export const storeToken = (token) => {
  authStorage.setToken(token)
  localStorage.setItem('credify_token_time', String(Date.now()))
}

/**
 * Clear all auth state from storage.
 */
export const clearAuth = () => {
  authStorage.clear()
  localStorage.removeItem('credify_token_time')
}

/**
 * Role hierarchy — higher index = more access.
 */
const ROLE_LEVELS = { student: 1, graduate: 1, company: 2, admin: 99 }

/**
 * Returns true if userRole meets the required role level.
 * @param {string} userRole
 * @param {string} requiredRole
 */
export const hasRole = (userRole, requiredRole) => {
  const userLevel     = ROLE_LEVELS[userRole]     || 0
  const requiredLevel = ROLE_LEVELS[requiredRole] || 0
  return userLevel >= requiredLevel
}

/**
 * Returns true if the user can access the dashboard for the given role.
 * @param {string} userRole
 * @param {'student'|'company'|'admin'} dashboardRole
 */
export const canAccessDashboard = (userRole, dashboardRole) => {
  if (dashboardRole === 'admin')   return userRole === 'admin'
  if (dashboardRole === 'company') return userRole === 'company'
  return userRole === 'student' || userRole === 'graduate'
}
