/**
 * Analytics event tracking.
 * Swap the console.log stubs for your real analytics provider
 * (e.g. Google Analytics 4, Mixpanel, Posthog, Amplitude).
 *
 * Install GA4: npm install react-ga4
 * Install Posthog: npm install posthog-js
 */

const isDev = import.meta.env.DEV

// ── Initialise ────────────────────────────────────────────────────────────────
export const initAnalytics = () => {
  if (isDev) return
  // ReactGA.initialize(import.meta.env.VITE_GA_MEASUREMENT_ID)
  // posthog.init(import.meta.env.VITE_POSTHOG_KEY, { api_host: 'https://app.posthog.com' })
}

// ── Page view ─────────────────────────────────────────────────────────────────
export const trackPageView = (path) => {
  if (isDev) { console.log('[Analytics] Page view:', path); return }
  // ReactGA.send({ hitType: 'pageview', page: path })
  // posthog.capture('$pageview', { $current_url: path })
}

// ── Custom event ──────────────────────────────────────────────────────────────
export const trackEvent = (eventName, properties = {}) => {
  if (isDev) { console.log('[Analytics] Event:', eventName, properties); return }
  // ReactGA.event({ action: eventName, ...properties })
  // posthog.capture(eventName, properties)
}

// ── Identify user ─────────────────────────────────────────────────────────────
export const identifyUser = (userId, traits = {}) => {
  if (isDev) { console.log('[Analytics] Identify:', userId, traits); return }
  // posthog.identify(userId, traits)
}

// ── Pre-defined events ────────────────────────────────────────────────────────
export const events = {
  SIGN_UP:              (role)    => trackEvent('sign_up', { role }),
  LOGIN:                ()        => trackEvent('login'),
  PROJECT_STARTED:      (skill)   => trackEvent('project_started', { skill }),
  PROJECT_SUBMITTED:    (skill)   => trackEvent('project_submitted', { skill }),
  BADGE_DOWNLOADED:     (skill)   => trackEvent('badge_downloaded', { skill }),
  CERTIFICATE_PURCHASED:(skill)   => trackEvent('certificate_purchased', { skill }),
  COURSE_ENROLLED:      (skill)   => trackEvent('course_enrolled', { skill }),
  COURSE_COMPLETED:     (skill)   => trackEvent('course_completed', { skill }),
  PAYMENT_INITIATED:    (amount)  => trackEvent('payment_initiated', { amount }),
  PAYMENT_SUCCESS:      (amount)  => trackEvent('payment_success', { amount }),
  PAYMENT_FAILED:       (reason)  => trackEvent('payment_failed', { reason }),
}
