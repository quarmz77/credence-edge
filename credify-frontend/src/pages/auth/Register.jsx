import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useAuth from '@/hooks/useAuth'
import toast from 'react-hot-toast'
import { Logo } from '@/components/layout/Navbar'
import { Eye, EyeOff, Mail, Lock, User, Building2, GraduationCap } from 'lucide-react'
import { SKILLS } from '@/utils/constants'

const TYPES = [
  { key: 'student', label: 'Student', icon: <GraduationCap size={14} /> },
  { key: 'graduate', label: 'Graduate', icon: <User size={14} /> },
  { key: 'company', label: 'Company', icon: <Building2 size={14} /> },
]

const Register = () => {
  const { register } = useAuth()
  const nav = useNavigate()
  const [type, setType] = useState('student')
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name: '', email: '', password: '',
    university: '', programme: '', companyName: '',
    industry: '', location: '', phone: '',
  })
  const [errors, setErrors] = useState({})

  const set = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }))

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    if (form.password.length < 8) e.password = 'Password must be at least 8 characters'
    if (type !== 'company' && !form.university.trim()) e.university = 'University is required'
    if (type === 'company' && !form.companyName.trim()) e.companyName = 'Company name is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (ev) => {
  ev.preventDefault()
  if (!validate()) return
  setLoading(true)
  try {
    await register({ ...form, role: type })
    toast.success('Welcome to Credify! 🎉')
    // Redirect based on account type
    if (type === 'company') nav('/company')
    else nav('/dashboard')
  } catch {
    toast.error('Something went wrong.')
  } finally {
    setLoading(false)
  }
}

  const FieldIcon = ({ icon, error, children }) => (
    <div style={{ position: 'relative' }}>
      <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#7a9ec0', display: 'flex' }}>{icon}</span>
      {children}
      {error && <p className="form-error">{error}</p>}
    </div>
  )

  return (
    <div className="auth-layout">
      {/* Left */}
      <div className="auth-left">
        <div className="auth-left-blob" style={{ left: '-15%', top: '-20%', width: 460, height: 460, background: 'rgba(21,101,192,0.14)' }} />
        <div className="auth-left-blob" style={{ right: '-10%', bottom: '-10%', width: 300, height: 300, background: 'rgba(13,122,82,0.12)' }} />
        <div className="auth-left-content">
          <Logo size={32} />
          <h2 className="auth-left-title" style={{ marginTop: 32 }}>
            Build Your Verified<br />Skills Profile
          </h2>
          <p className="auth-left-subtitle">
            Join thousands of students proving what they can do through real projects and verified credentials.
          </p>
          <div className="auth-feature-list">
            {[
              'Complete real micro-projects from companies',
              'Earn free rated skill badges',
              'Pay GHS 20 for verified certificates',
              'Climb the anonymous leaderboard',
              'Private — your work stays between you & reviewer',
            ].map(f => (
              <div key={f} className="auth-feature-item">
                <span className="auth-feature-dot" />
                {f}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right */}
      <div className="auth-right" style={{ overflowY: 'auto', padding: '40px 48px' }}>
        <div className="auth-card" style={{ maxWidth: 400, width: '100%' }}>
          <h1 className="auth-title">Create Account</h1>
          <p className="auth-subtitle">Start building your verified skills portfolio today</p>

          {/* Type tabs */}
          <div className="auth-type-tabs">
            {TYPES.map(t => (
              <button key={t.key}
                type="button"
                className={`auth-type-tab${type === t.key ? ' active' : ''}`}
                onClick={() => setType(t.key)}>
                {t.icon} {t.label}
              </button>
            ))}
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            {/* Name */}
            <div className="form-group">
              <label className="form-label">{type === 'company' ? 'Contact Person' : 'Full Name'} <span style={{ color: '#ef4444' }}>*</span></label>
              <div style={{ position: 'relative' }}>
                <User size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#7a9ec0' }} />
                <input className={`form-input${errors.name ? ' error' : ''}`} placeholder="e.g. Annastasia Amarachi"
                  value={form.name} onChange={set('name')} style={{ paddingLeft: 36 }} />
              </div>
              {errors.name && <p className="form-error">{errors.name}</p>}
            </div>

            {/* Company name */}
            {type === 'company' && (
              <div className="form-group">
                <label className="form-label">Company Name <span style={{ color: '#ef4444' }}>*</span></label>
                <div style={{ position: 'relative' }}>
                  <Building2 size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#7a9ec0' }} />
                  <input className={`form-input${errors.companyName ? ' error' : ''}`} placeholder="e.g. TechBridge Ltd"
                    value={form.companyName} onChange={set('companyName')} style={{ paddingLeft: 36 }} />
                </div>
                {errors.companyName && <p className="form-error">{errors.companyName}</p>}
              </div>
            )}

            {/* Email */}
            <div className="form-group">
              <label className="form-label">Email Address <span style={{ color: '#ef4444' }}>*</span></label>
              <div style={{ position: 'relative' }}>
                <Mail size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#7a9ec0' }} />
                <input className={`form-input${errors.email ? ' error' : ''}`} type="email" placeholder="you@email.com"
                  value={form.email} onChange={set('email')} style={{ paddingLeft: 36 }} />
              </div>
              {errors.email && <p className="form-error">{errors.email}</p>}
            </div>

            {/* Password */}
            <div className="form-group">
              <label className="form-label">Password <span style={{ color: '#ef4444' }}>*</span></label>
              <div style={{ position: 'relative' }}>
                <Lock size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#7a9ec0' }} />
                <input className={`form-input${errors.password ? ' error' : ''}`}
                  type={showPw ? 'text' : 'password'} placeholder="Min. 8 characters"
                  value={form.password} onChange={set('password')} style={{ paddingLeft: 36, paddingRight: 40 }} />
                <button type="button" onClick={() => setShowPw(p => !p)} style={{
                  position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', cursor: 'pointer', color: '#7a9ec0', padding: 0,
                }}>
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {errors.password && <p className="form-error">{errors.password}</p>}
            </div>

            {/* Student/Graduate fields */}
            {type !== 'company' && (
              <>
                <div className="form-group">
                  <label className="form-label">University <span style={{ color: '#ef4444' }}>*</span></label>
                  <input className={`form-input${errors.university ? ' error' : ''}`}
                    placeholder="e.g. University of Ghana"
                    value={form.university} onChange={set('university')} />
                  {errors.university && <p className="form-error">{errors.university}</p>}
                </div>
                <div className="form-group">
                  <label className="form-label">Programme</label>
                  <input className="form-input" placeholder="e.g. BSc Computer Science"
                    value={form.programme} onChange={set('programme')} />
                </div>
              </>
            )}

            {/* Company fields */}
            {type === 'company' && (
              <>
                <div className="form-group">
                  <label className="form-label">Industry</label>
                  <select className="form-input" value={form.industry} onChange={set('industry')}>
                    <option value="">Select industry</option>
                    {['Technology', 'Marketing', 'Finance', 'Logistics', 'Healthcare', 'Education', 'Media', 'Other'].map(i => (
                      <option key={i} value={i}>{i}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Location</label>
                  <input className="form-input" placeholder="e.g. Accra, Ghana"
                    value={form.location} onChange={set('location')} />
                </div>
              </>
            )}

            {/* Phone */}
            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input className="form-input" type="tel" placeholder="e.g. 0244123456"
                value={form.phone} onChange={set('phone')} />
            </div>

            <button type="submit" className="btn btn-primary btn-block"
              style={{ padding: '13px', fontSize: 15, marginTop: 4 }}
              disabled={loading}>
              {loading ? (
                <span style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center' }}>
                  <span style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.4)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} />
                  Creating account…
                </span>
              ) : 'Create Account →'}
            </button>

            <div className="auth-divider">or</div>

            <button type="button" className="auth-google-btn" onClick={() => toast('Google sign-up coming soon!')}>
              <svg width="18" height="18" viewBox="0 0 18 18"><path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.875 2.684-6.615z"/><path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z"/><path fill="#FBBC05" d="M3.964 10.707c-.18-.54-.282-1.117-.282-1.707s.102-1.167.282-1.707V4.961H.957C.347 6.175 0 7.55 0 9s.348 2.825.957 4.039l3.007-2.332z"/><path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.961L3.964 7.293C4.672 5.163 6.656 3.58 9 3.58z"/></svg>
              Continue with Google
            </button>

            <p className="auth-footer-text">
              Already have an account?{' '}
              <button className="auth-footer-link" onClick={() => nav('/login')}>Sign in</button>
            </p>
          </form>
        </div>
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}

export default Register
