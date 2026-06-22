import toast from 'react-hot-toast'

/**
 * Consistent toast helpers used across the app.
 * Centralising here means you can swap the toast library in one place.
 */

export const notify = {
  success: (msg) => toast.success(msg),
  error:   (msg) => toast.error(msg),
  info:    (msg) => toast(msg, { icon: 'ℹ️' }),
  warning: (msg) => toast(msg, { icon: '⚠️' }),
  loading: (msg) => toast.loading(msg),
  dismiss: (id)  => toast.dismiss(id),

  /** Show loading → auto-resolve to success/error */
  promise: (promise, { loading, success, error }) =>
    toast.promise(promise, { loading, success, error }),

  // ── Domain-specific toasts ────────────────────────────────────────────────
  projectStarted:        (title) => toast.success(`"${title}" added to My Projects!`),
  projectSubmitted:      ()      => toast.success('Submission received! Awaiting review.'),
  badgeDownloaded:       ()      => toast.success('Badge downloaded successfully!'),
  certPurchased:         ()      => toast.success('🎉 Certificate issued! Check your Certificates tab.'),
  profileSaved:          ()      => toast.success('Profile updated!'),
  settingsSaved:         ()      => toast.success('Settings saved.'),
  courseEnrolled:        (title) => toast.success(`Enrolled in "${title}"!`),
  courseCompleted:       (title) => toast.success(`"${title}" completed! Badge earned 🏅`),
  ratingSubmitted:       ()      => toast.success('Rating submitted! Badge issued automatically.'),
  companyApproved:       (name)  => toast.success(`${name} approved!`),
  projectApproved:       ()      => toast.success('Project approved and now live!'),
  paymentFailed:         ()      => toast.error('Payment failed. Please try again.'),
  copyToClipboard:       ()      => toast.success('Copied to clipboard!'),
  linkInvalid:           ()      => toast.error('Please enter a valid URL.'),
  fileTooLarge:          (max)   => toast.error(`File too large. Maximum size is ${max}MB.`),
  fileTypeInvalid:       ()      => toast.error('File type not supported.'),
  sessionExpired:        ()      => toast.error('Session expired. Please sign in again.'),
  featureComingSoon:     ()      => toast('This feature is coming soon!', { icon: '🚧' }),
}
