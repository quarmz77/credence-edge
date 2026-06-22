/**
 * @fileoverview
 * Shared JSDoc type definitions for Credify.
 * These act as a lightweight alternative to TypeScript interfaces,
 * giving editors auto-complete and inline docs without a TS build step.
 */

/**
 * @typedef {'student' | 'graduate' | 'company' | 'admin'} UserRole
 */

/**
 * @typedef {Object} User
 * @property {string}   id
 * @property {string}   name
 * @property {string}   email
 * @property {UserRole} role
 * @property {string}   [university]
 * @property {string}   [programme]
 * @property {string}   [phone]
 * @property {string}   [linkedin]
 * @property {string}   [location]
 * @property {string[]} [skills]
 * @property {string[]} [interests]
 * @property {string}   [avatar]
 * @property {boolean}  subscribed
 * @property {boolean}  profileComplete
 * @property {string}   [companyName]
 * @property {string}   [industry]
 */

/**
 * @typedef {'Open' | 'Closed'} ProjectStatus
 * @typedef {'Pending' | 'Approved' | 'Rejected'} ApprovalStatus
 */

/**
 * @typedef {Object} Project
 * @property {number}         id
 * @property {string}         title
 * @property {string}         description
 * @property {string}         skill
 * @property {string}         company
 * @property {string}         duration
 * @property {string}         type          - 'Remote' | 'In-Person' | 'Hybrid'
 * @property {ProjectStatus}  status
 * @property {ApprovalStatus} [approval]
 * @property {string}         [instructions]
 * @property {string}         [submissionMethod]
 */

/**
 * @typedef {'In Progress' | 'Submitted' | 'Reviewed'} SubmissionStatus
 * @typedef {'green' | 'yellow' | 'red'} Rating
 */

/**
 * @typedef {Object} MyProject
 * @property {number}           id
 * @property {string}           title
 * @property {string}           company
 * @property {string}           skill
 * @property {SubmissionStatus} status
 * @property {Rating|null}      rating
 * @property {string|null}      feedback
 * @property {string|null}      submittedAt
 */

/**
 * @typedef {Object} Course
 * @property {number} id
 * @property {string} title
 * @property {string} skill
 * @property {string} duration
 * @property {number} lessons
 * @property {string} description
 */

/**
 * @typedef {Object} MyCourse
 * @property {number} id
 * @property {string} title
 * @property {string} skill
 * @property {string} duration
 * @property {number} lessons
 * @property {number} progress   - 0–100
 * @property {'In Progress' | 'Completed'} status
 */

/**
 * @typedef {Object} Badge
 * @property {number}  id
 * @property {string}  title
 * @property {string}  skill
 * @property {string}  company
 * @property {string}  date
 * @property {Rating}  rating
 * @property {boolean} certEligible
 * @property {boolean} certPaid
 * @property {string}  [certId]
 */

/**
 * @typedef {Object} LeaderboardEntry
 * @property {number} rank
 * @property {string} name
 * @property {number} badges
 * @property {number} score
 * @property {number} green
 * @property {number} yellow
 * @property {number} red
 */

/**
 * @typedef {Object} PaymentPayload
 * @property {string} email
 * @property {string} name
 * @property {string} [phone]
 * @property {number} amount
 * @property {string} reference
 * @property {string} badgeId
 */

/**
 * @typedef {Object} ApiResponse
 * @property {boolean} success
 * @property {*}       data
 * @property {string}  [message]
 * @property {number}  [statusCode]
 */

/**
 * @typedef {Object} PaginatedResponse
 * @property {*[]}   data
 * @property {number} total
 * @property {number} page
 * @property {number} perPage
 * @property {number} totalPages
 */

export {}
