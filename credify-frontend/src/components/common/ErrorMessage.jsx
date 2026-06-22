import { AlertCircle } from 'lucide-react'

const ErrorMessage = ({ message = 'Something went wrong.', onRetry }) => (
  <div style={{
    display: 'flex', flexDirection: 'column', alignItems: 'center',
    justifyContent: 'center', padding: '48px 20px', textAlign: 'center',
  }}>
    <div style={{
      width: 56, height: 56, borderRadius: '50%',
      background: '#fee2e2', display: 'flex', alignItems: 'center',
      justifyContent: 'center', marginBottom: 16,
    }}>
      <AlertCircle size={24} color="#ef4444" />
    </div>
    <h3 style={{ fontFamily: "'Clash Display', sans-serif", fontSize: 17, fontWeight: 700, color: '#0d1f35', marginBottom: 8 }}>
      Oops!
    </h3>
    <p style={{ fontSize: 14, color: '#4a6080', marginBottom: 20, maxWidth: 340 }}>{message}</p>
    {onRetry && (
      <button className="btn btn-outline btn-sm" onClick={onRetry}>Try Again</button>
    )}
  </div>
)

export default ErrorMessage
