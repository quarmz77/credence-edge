import { CheckCircle, XCircle, Clock } from 'lucide-react'
import Button from '@/components/common/Button'
import { useNavigate } from 'react-router-dom'

const STATES = {
  success: {
    icon: <CheckCircle size={48} color="#0d7a52" />,
    bg: '#f0fdf4', border: '#bbf7d0',
    title: 'Payment Successful!',
    titleColor: '#166534',
  },
  failed: {
    icon: <XCircle size={48} color="#dc2626" />,
    bg: '#fef2f2', border: '#fecaca',
    title: 'Payment Failed',
    titleColor: '#991b1b',
  },
  pending: {
    icon: <Clock size={48} color="#b45309" />,
    bg: '#fefce8', border: '#fde68a',
    title: 'Payment Pending',
    titleColor: '#854d0e',
  },
}

const PaymentStatus = ({ status = 'success', reference, message, onRetry }) => {
  const nav = useNavigate()
  const state = STATES[status] || STATES.success

  return (
    <div style={{
      background: state.bg, border: `1.5px solid ${state.border}`,
      borderRadius: 16, padding: '36px 32px', textAlign: 'center',
    }}>
      <div style={{ marginBottom: 16 }}>{state.icon}</div>
      <h3 style={{
        fontFamily: "'Clash Display',sans-serif",
        fontSize: 22, fontWeight: 700,
        color: state.titleColor, marginBottom: 8,
      }}>{state.title}</h3>

      {message && (
        <p style={{ fontSize: 14, color: '#4a6080', marginBottom: 16, lineHeight: 1.65 }}>{message}</p>
      )}

      {reference && (
        <div style={{
          display: 'inline-block', padding: '8px 18px',
          background: 'rgba(0,0,0,0.05)', borderRadius: 20,
          fontFamily: 'monospace', fontSize: 13, color: '#4a6080',
          marginBottom: 24, letterSpacing: '0.5px',
        }}>
          Ref: {reference}
        </div>
      )}

      <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
        {status === 'success' && (
          <>
            <Button size="sm" onClick={() => nav('/dashboard/certificates')}>View Certificates →</Button>
            <Button size="sm" variant="outline" onClick={() => nav('/dashboard')}>Go to Dashboard</Button>
          </>
        )}
        {status === 'failed' && onRetry && (
          <Button size="sm" onClick={onRetry}>Try Again</Button>
        )}
        {status === 'pending' && (
          <Button size="sm" variant="outline" onClick={() => nav('/dashboard')}>Go to Dashboard</Button>
        )}
      </div>
    </div>
  )
}

export default PaymentStatus
