import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Logo } from '@/components/layout/Navbar'
import Button from '@/components/common/Button'
import toast from 'react-hot-toast'
import { Lock, Eye, EyeOff } from 'lucide-react'

const ResetPassword = () => {
  const nav = useNavigate()
  const [form, setForm] = useState({ password: '', confirm: '' })
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.password.length < 8) { toast.error('Password must be at least 8 characters'); return }
    if (form.password !== form.confirm) { toast.error('Passwords do not match'); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1000))
    setLoading(false)
    toast.success('Password reset successfully!')
    nav('/login')
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f0f7ff', padding: 20 }}>
      <div className="card" style={{ width: '100%', maxWidth: 440, padding: '44px' }}>
        <div style={{ marginBottom: 28 }}><Logo /></div>
        <h1 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 24, fontWeight: 700, marginBottom: 8 }}>Set New Password</h1>
        <p style={{ color: '#4a6080', fontSize: 14, marginBottom: 28 }}>Choose a strong password for your Credify account.</p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {[
            { label: 'New Password', key: 'password', placeholder: 'Min. 8 characters' },
            { label: 'Confirm Password', key: 'confirm', placeholder: 'Repeat your password' },
          ].map(f => (
            <div key={f.key} className="form-group">
              <label className="form-label">{f.label} <span style={{ color: '#ef4444' }}>*</span></label>
              <div style={{ position: 'relative' }}>
                <Lock size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#7a9ec0' }} />
                <input
                  className="form-input"
                  type={showPw ? 'text' : 'password'}
                  placeholder={f.placeholder}
                  value={form[f.key]}
                  onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                  style={{ paddingLeft: 36, paddingRight: 40 }}
                />
                {f.key === 'password' && (
                  <button type="button" onClick={() => setShowPw(p => !p)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#7a9ec0', padding: 0 }}>
                    {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                )}
              </div>
            </div>
          ))}
          <Button type="submit" loading={loading} block>Reset Password →</Button>
        </form>
      </div>
    </div>
  )
}

export default ResetPassword
