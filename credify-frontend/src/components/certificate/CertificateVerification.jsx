import { useState } from 'react'
import Button from '@/components/common/Button'
import { Shield, CheckCircle, XCircle } from 'lucide-react'

const MOCK_VALID_CERTS = ['CRED-2025-ABC123', 'CRED-2025-XYZ789']

const CertificateVerification = () => {
  const [certId, setCertId] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleVerify = async (e) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 900))
    setLoading(false)
    const isValid = MOCK_VALID_CERTS.includes(certId.trim().toUpperCase())
    setResult(isValid
      ? { valid: true, name: 'Annastasia Amarachi', skill: 'Marketing', project: 'Social Media Campaign Design', rating: 'Excellent', date: 'Apr 12, 2025' }
      : { valid: false }
    )
  }

  return (
    <div style={{ maxWidth: 520, margin: '0 auto' }}>
      <form onSubmit={handleVerify} style={{ display: 'flex', gap: 10, marginBottom: 24 }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <Shield size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#7a9ec0' }} />
          <input
            className="form-input"
            placeholder="Enter Certificate ID (e.g. CRED-2025-ABC123)"
            value={certId}
            onChange={e => setCertId(e.target.value)}
            style={{ paddingLeft: 36 }}
          />
        </div>
        <Button type="submit" loading={loading} size="sm">Verify</Button>
      </form>

      {result && (
        <div style={{
          borderRadius: 14, padding: '24px 28px',
          background: result.valid ? '#f0fdf4' : '#fef2f2',
          border: `1.5px solid ${result.valid ? '#bbf7d0' : '#fecaca'}`,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: result.valid ? 16 : 0 }}>
            {result.valid
              ? <CheckCircle size={20} color="#16a34a" />
              : <XCircle size={20} color="#dc2626" />}
            <span style={{ fontWeight: 700, fontSize: 15, color: result.valid ? '#15803d' : '#dc2626' }}>
              {result.valid ? 'Certificate Verified ✓' : 'Certificate Not Found'}
            </span>
          </div>
          {result.valid && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 4 }}>
              {[['Name', result.name], ['Project', result.project], ['Skill', result.skill], ['Rating', result.rating], ['Issued', result.date]].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', gap: 8 }}>
                  <span style={{ fontSize: 13, color: '#4a6080', width: 60, flexShrink: 0 }}>{k}:</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#0d1f35' }}>{v}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default CertificateVerification
