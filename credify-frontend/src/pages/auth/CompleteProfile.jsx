import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useAuth from '@/hooks/useAuth'
import Button from '@/components/common/Button'
import toast from 'react-hot-toast'
import { SKILLS } from '@/utils/constants'
import { CheckCircle } from 'lucide-react'

const STEPS = ['Basic Info', 'Education', 'Skills & Interests', 'Contact']

const CompleteProfile = () => {
  const { user, updateUser } = useAuth()
  const nav = useNavigate()
  const [step, setStep] = useState(0)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name: user?.name || '',
    university: user?.university || '',
    programme: user?.programme || '',
    location: '',
    phone: user?.phone || '',
    linkedin: '',
    skills: [],
    interests: '',
  })

  const set = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }))

  const toggleSkill = (skill) => {
    setForm(p => ({
      ...p,
      skills: p.skills.includes(skill)
        ? p.skills.filter(s => s !== skill)
        : [...p.skills, skill],
    }))
  }

  const handleNext = () => {
    if (step < STEPS.length - 1) setStep(s => s + 1)
  }

  const handleSubmit = async () => {
    setLoading(true)
    await new Promise(r => setTimeout(r, 1000))
    updateUser({ ...form, profileComplete: true })
    setLoading(false)
    toast.success('Profile complete! Welcome to Credify 🎉')
    nav('/dashboard')
  }

  const inputStyle = { padding: '11px 14px', border: '1.5px solid #c3d8f0', borderRadius: 10, fontFamily: 'inherit', fontSize: 14, outline: 'none', width: '100%', color: '#0d1f35' }

  return (
    <div style={{ minHeight: '100vh', background: '#f0f7ff', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px' }}>
      <div style={{ width: '100%', maxWidth: 560 }}>
        {/* Progress */}
        <div style={{ marginBottom: 28 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
            {STEPS.map((s, i) => (
              <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{
                  width: 28, height: 28, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: i < step ? '#0d7a52' : i === step ? 'linear-gradient(135deg,#0f3460,#0d7a52)' : '#e1ecf8',
                  color: i <= step ? '#fff' : '#7a9ec0', fontSize: 12, fontWeight: 800, flexShrink: 0,
                }}>
                  {i < step ? <CheckCircle size={14} /> : i + 1}
                </div>
                <span style={{ fontSize: 12, fontWeight: i === step ? 700 : 500, color: i === step ? '#0d1f35' : '#7a9ec0' }}>{s}</span>
              </div>
            ))}
          </div>
          <div style={{ height: 4, background: '#e1ecf8', borderRadius: 2 }}>
            <div style={{ height: '100%', width: `${((step) / (STEPS.length - 1)) * 100}%`, background: 'linear-gradient(90deg,#0f3460,#0d7a52)', borderRadius: 2, transition: 'width 0.3s' }} />
          </div>
        </div>

        <div className="card" style={{ padding: '36px' }}>
          <h2 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 22, fontWeight: 700, marginBottom: 4 }}>
            {STEPS[step]}
          </h2>
          <p style={{ color: '#4a6080', fontSize: 14, marginBottom: 28 }}>
            {['Tell us who you are', 'Where are you studying?', 'What are you good at?', 'How can we reach you?'][step]}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Step 0: Basic Info */}
            {step === 0 && (
              <>
                <div className="form-group">
                  <label className="form-label">Full Name *</label>
                  <input style={inputStyle} value={form.name} onChange={set('name')} placeholder="e.g. Annastasia Amarachi" />
                </div>
                <div className="form-group">
                  <label className="form-label">Location</label>
                  <input style={inputStyle} value={form.location} onChange={set('location')} placeholder="e.g. Accra, Ghana" />
                </div>
              </>
            )}

            {/* Step 1: Education */}
            {step === 1 && (
              <>
                <div className="form-group">
                  <label className="form-label">University *</label>
                  <input style={inputStyle} value={form.university} onChange={set('university')} placeholder="e.g. University of Ghana" />
                </div>
                <div className="form-group">
                  <label className="form-label">Programme</label>
                  <input style={inputStyle} value={form.programme} onChange={set('programme')} placeholder="e.g. BSc Computer Science" />
                </div>
              </>
            )}

            {/* Step 2: Skills */}
            {step === 2 && (
              <>
                <div className="form-group">
                  <label className="form-label">Skills (select all that apply)</label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 6 }}>
                    {SKILLS.map(s => (
                      <button key={s} type="button" onClick={() => toggleSkill(s)}
                        className={`btn btn-sm ${form.skills.includes(s) ? 'btn-primary' : 'btn-outline'}`}
                        style={{ borderRadius: 20 }}>
                        {form.skills.includes(s) ? '✓ ' : ''}{s}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Interests</label>
                  <input style={inputStyle} value={form.interests} onChange={set('interests')} placeholder="e.g. UI/UX, Digital Marketing, Data Science" />
                </div>
              </>
            )}

            {/* Step 3: Contact */}
            {step === 3 && (
              <>
                <div className="form-group">
                  <label className="form-label">Phone Number</label>
                  <input style={inputStyle} type="tel" value={form.phone} onChange={set('phone')} placeholder="e.g. 0244123456" />
                </div>
                <div className="form-group">
                  <label className="form-label">LinkedIn (optional)</label>
                  <input style={inputStyle} value={form.linkedin} onChange={set('linkedin')} placeholder="linkedin.com/in/yourname" />
                </div>
                <div style={{ background: '#f0fdf4', borderRadius: 10, padding: '14px 16px', fontSize: 13, color: '#166534', lineHeight: 1.6 }}>
                  ✅ Subscription required to unlock full access to projects and certificates. You can subscribe after completing your profile.
                </div>
              </>
            )}
          </div>

          <div style={{ display: 'flex', gap: 10, marginTop: 28 }}>
            {step > 0 && (
              <Button variant="outline" onClick={() => setStep(s => s - 1)}>← Back</Button>
            )}
            {step < STEPS.length - 1
              ? <Button block onClick={handleNext}>Continue →</Button>
              : <Button block loading={loading} onClick={handleSubmit}>Complete Profile →</Button>
            }
          </div>
        </div>
      </div>
    </div>
  )
}

export default CompleteProfile
