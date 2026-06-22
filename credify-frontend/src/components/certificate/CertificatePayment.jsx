import { useState } from 'react'
import Button from '@/components/common/Button'
import toast from 'react-hot-toast'
import { generateCertificateId } from '@/utils/generateCertificateId'
import { Phone, Shield } from 'lucide-react'

const PAYMENT_METHODS = [
  { key: 'mtn', label: 'MTN Mobile Money', emoji: '🟡', prefix: '054 / 055 / 059' },
  { key: 'vodafone', label: 'Vodafone Cash', emoji: '🔴', prefix: '050 / 020' },
  { key: 'airteltigo', label: 'AirtelTigo Money', emoji: '🔵', prefix: '026 / 056 / 027' },
]

const CertificatePayment = ({ badge, userName, onSuccess, onCancel }) => {
  const [method, setMethod] = useState('mtn')
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)

  const handlePay = async (e) => {
    e.preventDefault()
    if (!phone.trim()) { toast.error('Enter your mobile number'); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1500))
    setLoading(false)
    const certId = generateCertificateId()
    toast.success('Payment successful! Certificate issued.')
    onSuccess?.({ certId, badgeId: badge.id })
  }

  return (
    <form onSubmit={handlePay} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Summary */}
      <div style={{
        background: 'linear-gradient(135deg,rgba(15,52,96,0.06),rgba(13,122,82,0.06))',
        borderRadius: 12, padding: '16px 18px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <div>
          <p style={{ fontSize: 13.5, fontWeight: 700, color: '#0d1f35', marginBottom: 2 }}>{badge?.title}</p>
          <p style={{ fontSize: 12, color: '#4a6080' }}>Verified Certificate — {badge?.skill}</p>
        </div>
        <div style={{
          fontFamily: "'Clash Display',sans-serif", fontSize: 22, fontWeight: 800,
          background: 'linear-gradient(135deg,#0f3460,#0d7a52)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
        }}>GHS 20</div>
      </div>

      {/* Payment Method */}
      <div>
        <label className="form-label">Payment Method</label>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 6 }}>
          {PAYMENT_METHODS.map(m => (
            <label key={m.key} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '12px 16px', borderRadius: 10, cursor: 'pointer',
              border: `1.5px solid ${method === m.key ? '#1565c0' : '#c3d8f0'}`,
              background: method === m.key ? '#f0f7ff' : '#fff',
              transition: 'all 0.15s',
            }}>
              <input type="radio" name="method" value={m.key} checked={method === m.key}
                onChange={() => setMethod(m.key)} style={{ accentColor: '#1565c0' }} />
              <span style={{ fontSize: 18 }}>{m.emoji}</span>
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: '#0d1f35' }}>{m.label}</div>
                <div style={{ fontSize: 11.5, color: '#7a9ec0' }}>{m.prefix}</div>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Phone */}
      <div className="form-group">
        <label className="form-label">Mobile Number <span style={{ color: '#ef4444' }}>*</span></label>
        <div style={{ position: 'relative' }}>
          <Phone size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#7a9ec0' }} />
          <input
            className="form-input"
            type="tel"
            placeholder="e.g. 0244123456"
            value={phone}
            onChange={e => setPhone(e.target.value)}
            style={{ paddingLeft: 36 }}
          />
        </div>
      </div>

      {/* Security note */}
      <div style={{
        display: 'flex', alignItems: 'flex-start', gap: 10,
        background: '#f0fdf4', borderRadius: 8, padding: '10px 14px',
        fontSize: 12.5, color: '#166534',
      }}>
        <Shield size={14} style={{ flexShrink: 0, marginTop: 1 }} />
        <span>You will receive a prompt on your phone to approve GHS 20. A unique certificate ID will be issued after payment.</span>
      </div>

      <div style={{ display: 'flex', gap: 10 }}>
        <Button type="submit" loading={loading} style={{ flex: 1 }}>
          Pay GHS 20 →
        </Button>
        <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
      </div>
    </form>
  )
}

export default CertificatePayment
