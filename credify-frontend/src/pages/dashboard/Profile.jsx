import { useState } from 'react'
import useAuth from '@/hooks/useAuth'
import Button from '@/components/common/Button'
import Input from '@/components/common/Input'
import Select from '@/components/common/Select'
import toast from 'react-hot-toast'
import { SKILLS } from '@/utils/constants'
import { Camera, Linkedin, Phone, Mail, MapPin, GraduationCap } from 'lucide-react'

const TABS = ['Personal Info', 'Education', 'Skills & Interests', 'Contact']

const Profile = () => {
  const { user, updateUser } = useAuth()
  const [tab, setTab] = useState(0)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name: user?.name || '',
    location: user?.location || '',
    university: user?.university || '',
    programme: user?.programme || '',
    skills: user?.skills || [],
    interests: user?.interests?.join(', ') || '',
    phone: user?.phone || '',
    email: user?.email || '',
    linkedin: user?.linkedin || '',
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

  const handleSave = async () => {
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    updateUser(form)
    setLoading(false)
    toast.success('Profile updated!')
  }

  return (
    <div className="animate-fade-up">
      <div className="dash-header">
        <h1>My Profile</h1>
        <p>Keep your profile up to date for the best experience on Credify.</p>
      </div>

      {/* Avatar + quick info */}
      <div className="card" style={{ padding: '28px', marginBottom: 24, display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flexShrink: 0 }}>
          <div style={{
            width: 80, height: 80, borderRadius: '50%',
            background: 'linear-gradient(135deg,#0f3460,#0d7a52)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: "'Clash Display',sans-serif", fontWeight: 800,
            fontSize: 30, color: '#fff', overflow: 'hidden',
          }}>
            {user?.avatar
              ? <img src={user.avatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              : user?.name?.charAt(0)}
          </div>
          <button style={{
            position: 'absolute', bottom: 0, right: 0,
            width: 26, height: 26, borderRadius: '50%',
            background: 'linear-gradient(135deg,#1565c0,#10a070)',
            border: '2px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer',
          }}>
            <Camera size={12} color="#fff" />
          </button>
        </div>
        <div style={{ flex: 1 }}>
          <h2 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 20, fontWeight: 700, marginBottom: 4 }}>{user?.name}</h2>
          <p style={{ fontSize: 14, color: '#4a6080', marginBottom: 8 }}>{user?.email}</p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <span className="pill pill-blue" style={{ textTransform: 'capitalize' }}>{user?.role}</span>
            {user?.university && <span className="pill pill-gray">{user.university}</span>}
            {user?.subscribed && <span className="pill pill-green">✓ Subscribed</span>}
          </div>
        </div>
        <Button size="sm" loading={loading} onClick={handleSave}>Save Changes</Button>
      </div>

      {/* Tab nav */}
      <div style={{ display: 'flex', gap: 4, background: '#fff', borderRadius: 12, padding: 6, border: '1px solid #e1ecf8', marginBottom: 20, flexWrap: 'wrap' }}>
        {TABS.map((t, i) => (
          <button key={t} onClick={() => setTab(i)} className={`btn btn-sm ${tab === i ? 'btn-primary' : 'btn-ghost'}`}
            style={{ flex: 1, minWidth: 120 }}>
            {t}
          </button>
        ))}
      </div>

      <div className="card" style={{ padding: '30px' }}>
        {/* Tab 0: Personal */}
        {tab === 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <h3 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 17, fontWeight: 700, marginBottom: 4 }}>Personal Information</h3>
            <div className="grid-2" style={{ gap: 16 }}>
              <Input label="Full Name" name="name" value={form.name} onChange={set('name')} placeholder="Your full name" required />
              <div className="form-group">
                <label className="form-label">Location</label>
                <div style={{ position: 'relative' }}>
                  <MapPin size={14} style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: '#7a9ec0' }} />
                  <input className="form-input" placeholder="e.g. Accra, Ghana" value={form.location} onChange={set('location')} style={{ paddingLeft: 34 }} />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 1: Education */}
        {tab === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <h3 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 17, fontWeight: 700, marginBottom: 4 }}>Education</h3>
            <div className="form-group">
              <label className="form-label">University</label>
              <div style={{ position: 'relative' }}>
                <GraduationCap size={14} style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: '#7a9ec0' }} />
                <input className="form-input" placeholder="e.g. University of Ghana" value={form.university} onChange={set('university')} style={{ paddingLeft: 34 }} />
              </div>
            </div>
            <Input label="Programme" name="programme" value={form.programme} onChange={set('programme')} placeholder="e.g. BSc Computer Science" />
            <Select
              label="Education Level"
              name="level"
              value="University"
              options={['University', 'Polytechnic', 'College of Education', 'Secondary School']}
            />
          </div>
        )}

        {/* Tab 2: Skills */}
        {tab === 2 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <h3 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 17, fontWeight: 700, marginBottom: 4 }}>Skills & Interests</h3>
            <div className="form-group">
              <label className="form-label">Skills</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
                {SKILLS.map(s => (
                  <button key={s} type="button" onClick={() => toggleSkill(s)}
                    className={`btn btn-sm ${form.skills.includes(s) ? 'btn-primary' : 'btn-outline'}`}
                    style={{ borderRadius: 20 }}>
                    {form.skills.includes(s) ? '✓ ' : ''}{s}
                  </button>
                ))}
              </div>
            </div>
            <Input label="Interests" name="interests" value={form.interests} onChange={set('interests')}
              placeholder="e.g. UI/UX, Digital Marketing, Data Science" hint="Comma-separated list" />
          </div>
        )}

        {/* Tab 3: Contact */}
        {tab === 3 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <h3 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 17, fontWeight: 700, marginBottom: 4 }}>Contact Details</h3>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={14} style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: '#7a9ec0' }} />
                <input className="form-input" type="email" value={form.email} onChange={set('email')} style={{ paddingLeft: 34 }} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Mobile Number</label>
              <div style={{ position: 'relative' }}>
                <Phone size={14} style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: '#7a9ec0' }} />
                <input className="form-input" type="tel" placeholder="e.g. 0244123456" value={form.phone} onChange={set('phone')} style={{ paddingLeft: 34 }} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">LinkedIn (optional)</label>
              <div style={{ position: 'relative' }}>
                <Linkedin size={14} style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: '#7a9ec0' }} />
                <input className="form-input" placeholder="linkedin.com/in/yourname" value={form.linkedin} onChange={set('linkedin')} style={{ paddingLeft: 34 }} />
              </div>
            </div>
          </div>
        )}

        <div style={{ marginTop: 24, paddingTop: 20, borderTop: '1px solid #e1ecf8', display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <Button variant="outline" size="sm" onClick={() => setForm({ name: user?.name || '', location: user?.location || '', university: user?.university || '', programme: user?.programme || '', skills: user?.skills || [], interests: '', phone: user?.phone || '', email: user?.email || '', linkedin: user?.linkedin || '' })}>
            Reset
          </Button>
          <Button size="sm" loading={loading} onClick={handleSave}>Save Changes</Button>
        </div>
      </div>
    </div>
  )
}

export default Profile
