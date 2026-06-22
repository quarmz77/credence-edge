/**
 * Barrel export for all utility modules.
 *
 * Usage:
 *   import { formatDate, calculateScore, groupBy, slugify, formatCurrency } from '@/utils'
 */

// Date
export * from './formatDate'
export * from './dateHelpers' // re-export from lib too for convenience

// Scoring
export * from './calculateScore'

// Certificate
export * from './generateCertificateId'

// Validation
export * from './validators'

// String
export * from './string'

// Array
export * from './array'

// Currency
export * from './currency'

// Clipboard
export * from './clipboard'

// Constants (named exports only — avoid default collision)
export {
  APP_NAME,
  CERTIFICATE_PRICE,
  CURRENCY,
  USER_ROLES,
  PROJECT_STATUS,
  SUBMISSION_STATUS,
  RATINGS,
  SKILLS,
  SKILL_COLORS,
  MOCK_PROJECTS,
  MOCK_COURSES,
  MOCK_LEADERBOARD,
  MOCK_MY_PROJECTS,
  MOCK_BADGES,
} from './constants'
