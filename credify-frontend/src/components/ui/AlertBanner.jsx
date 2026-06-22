import { useState } from 'react'
import { AlertCircle, CheckCircle, Info, AlertTriangle, X } from 'lucide-react'

/**
 * Alert / banner component for inline feedback.
 *
 * Usage:
 *   <AlertBanner variant="info" message="Your profile is incomplete." />
 *   <AlertBanner variant="success" message="Payment received!" dismissible />
 *   <AlertBanner variant="warning" title="Action needed" message="Please verify your email." />
 */

const VARIANTS = {
  info: {
    bg: '#dbeafe', border: '#93c5fd', color: '#1d4ed8',
    icon: <Info size={16} />,
  },
  success: {
    bg: '#dcfce7', border: '#86efac', color: '#166534',
    icon: <CheckCircle size={16} />,
  },
  warning: {
    bg: '#fef9c3', border: '#fde68a', color: '#854d0e',
    icon: <AlertTriangle size={16} />,
  },
  error: {
    bg: '#fee2e2', border: '#fca5a5', color: '#991b1b',
    icon: <AlertCircle size={16} />,
  },
}

const AlertBanner = ({
  variant = 'info',
  title,
  message,
  dismissible = false,
  action,
  actionLabel,
  style: extraStyle = {},
}) => {
  const [dismissed, setDismissed] = useState(false)
  if (dismissed) return null

  const v = VARIANTS[variant] || VARIANTS.info

  return (
    <div style={{
      display: 'flex',
      alignItems: 'flex-start',
      gap: 12,
      background: v.bg,
      border: `1px solid ${v.border}`,
      borderRadius: 12,
      padding: '14px 16px',
      ...extraStyle,
    }}>
      <span style={{ color: v.color, flexShrink: 0, marginTop: 1 }}>{v.icon}</span>

      <div style={{ flex: 1, minWidth: 0 }}>
        {title && (
          <div style={{
            fontSize: 13.5,
            fontWeight: 700,
            color: v.color,
            marginBottom: message ? 4 : 0,
          }}>{title}</div>
        )}
        {message && (
          <div style={{ fontSize: 13.5, color: v.color, lineHeight: 1.6 }}>{message}</div>
        )}
        {action && actionLabel && (
          <button
            onClick={action}
            style={{
              marginTop: 8,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: v.color,
              fontSize: 13,
              fontWeight: 700,
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              padding: 0,
              textDecoration: 'underline',
            }}
          >
            {actionLabel} →
          </button>
        )}
      </div>

      {dismissible && (
        <button
          onClick={() => setDismissed(true)}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: v.color,
            opacity: 0.6,
            padding: 0,
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            transition: 'opacity 0.15s',
          }}
          onMouseEnter={e => e.currentTarget.style.opacity = '1'}
          onMouseLeave={e => e.currentTarget.style.opacity = '0.6'}
        >
          <X size={15} />
        </button>
      )}
    </div>
  )
}

export default AlertBanner
