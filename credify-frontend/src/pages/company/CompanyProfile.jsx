import { useState } from 'react'
import useAuth from '@/hooks/useAuth'
import Button from '@/components/common/Button'
import Input from '@/components/common/Input'
import TextArea from '@/components/common/TextArea'
import Select from '@/components/common/Select'
import toast from 'react-hot-toast'
import { Building2, MapPin, Globe, Phone, Mail, Shield } from 'lucide-react'

const INDUSTRIES = ['Technology', 'Marketing', 'Finance', 'Logistics', 'Healthcare', 'Education', 'Media', 'Consulting', 'Other']

const CompanyProfile = () => {
  const { user, updateUser } = useAuth()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    companyName: user?.companyName || 'TechBridge Ltd',
    industry: user?.industry || 'Technology',
    location: user?.location || 'Accra, Ghana',
    address: user?.address || '',
    description: user?.description || '',
    website: user?.website || '',
    phone: user?.phone || '',
    email: user?.email || '',
    registrationStatus: user?.registrationStatus || 'Registered',
  })

  const set = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }))

  const handleSave = async (e) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 900))
    updateUser(form)
    setLoading(false)
    toast.success('Company profile updated!')
  }

  return (
    <div className="animate-fade-up">
      <div className="dash-header">
        <h1>Company Profile</h1>
        <p>Keep your profile updated. Admin verification is required to go live.</p>
      </div>

      {/* Verification status */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 12,
        background: '#f0fdf4', border: '1px solid #bbf7d0',
        borderRadius: 12, padding: '14px 18px', marginBottom: 24,
      }}>
        <Shield size={18} color="#0d7a52" style={{ flexShrink: 0 }} />
        <div>
          <p style={{ fontSize: 13.5, color: '#166534', fontWeight: 700 }}>Verification Pending</p>
          <p style={{ fontSize: 12.5, color: '#166534' }}>
            Your company profile has been submitted for admin review. Projects will go live once verified.
          </p>
        </div>
        <span className="pill pill-yellow" style={{ flexShrink: 0, marginLeft: 'auto' }}>Under Review</span>
      </div>

      <form onSubmit={handleSave}>
        <div className="grid-2" style={{ gap: 24, alignItems: 'start' }}>
          {/* Left: Company Details */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="card" style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: 18 }}>
              {/* Logo placeholder */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 6 }}>
                <div style={{
                  width: 72, height: 72, borderRadius: 14,
                  background: 'linear-gradient(135deg,#0f3460,#0d7a52)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#fff', fontFamily: "'Clash Display',sans-serif",
                  fontWeight: 800, fontSize: 28, flexShrink: 0,
                }}>
                  {form.companyName?.charAt(0) || 'C'}
                </div>
                <div>
                  <div style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 18, fontWeight: 700 }}>{form.companyName}</div>
                  <div style={{ fontSize: 13, color: '#4a6080', marginTop: 2 }}>{form.industry} · {form.location}</div>
                  <button type="button" className="btn btn-ghost btn-sm" style={{ padding: '4px 0', fontSize: 12, color: '#1565c0', marginTop: 4 }}>
                    Upload Logo
                  </button>
                </div>
              </div>

              <h3 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 15, fontWeight: 700, paddingTop: 8, borderTop: '1px solid #e1ecf8' }}>Company Information</h3>

              <Input label="Company Name" name="companyName" value={form.companyName} onChange={set('companyName')} required />
              <Select label="Industry" name="industry" value={form.industry} onChange={set('industry')} options={INDUSTRIES} />
              <Select label="Registration Status" name="registrationStatus" value={form.registrationStatus} onChange={set('registrationStatus')}
                options={['Registered', 'Sole Proprietor', 'Partnership', 'NGO', 'Other']} />
              <TextArea label="Short Description" name="description" value={form.description} onChange={set('description')}
                placeholder="A brief description of your company, what you do and what kind of talent you're looking for." rows={3} />
            </div>
          </div>

          {/* Right: Location & Contact */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="card" style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: 18 }}>
              <h3 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 15, fontWeight: 700 }}>Location & Address</h3>
              <div className="form-group">
                <label className="form-label">Location</label>
                <div style={{ position: 'relative' }}>
                  <MapPin size={14} style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: '#7a9ec0' }} />
                  <input className="form-input" placeholder="e.g. Accra, Ghana" value={form.location} onChange={set('location')} style={{ paddingLeft: 34 }} />
                </div>
              </div>
              <Input label="Full Address" name="address" value={form.address} onChange={set('address')} placeholder="Street address, city, region" />
            </div>

            <div className="card" style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: 18 }}>
              <h3 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 15, fontWeight: 700 }}>Contact Details</h3>
              <div className="form-group">
                <label className="form-label">Email</label>
                <div style={{ position: 'relative' }}>
                  <Mail size={14} style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: '#7a9ec0' }} />
                  <input className="form-input" type="email" value={form.email} onChange={set('email')} style={{ paddingLeft: 34 }} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Phone</label>
                <div style={{ position: 'relative' }}>
                  <Phone size={14} style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: '#7a9ec0' }} />
                  <input className="form-input" type="tel" placeholder="e.g. 0302123456" value={form.phone} onChange={set('phone')} style={{ paddingLeft: 34 }} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Website (optional)</label>
                <div style={{ position: 'relative' }}>
                  <Globe size={14} style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: '#7a9ec0' }} />
                  <input className="form-input" type="url" placeholder="https://yourcompany.com" value={form.website} onChange={set('website')} style={{ paddingLeft: 34 }} />
                </div>
              </div>
            </div>

            <Button type="submit" loading={loading} block>Save Profile →</Button>
          </div>
        </div>
      </form>
    </div>
  )
}

export default CompanyProfile
