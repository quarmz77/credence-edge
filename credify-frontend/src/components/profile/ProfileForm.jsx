import { useState } from 'react'
import Input from '@/components/common/Input'
import Select from '@/components/common/Select'
import Button from '@/components/common/Button'
import { SKILLS } from '@/utils/constants'
import toast from 'react-hot-toast'

const ProfileForm = ({ user, onSave, onCancel }) => {
  const [form, setForm] = useState({
    name: user?.name || '',
    university: user?.university || '',
    programme: user?.programme || '',
    phone: user?.phone || '',
    email: user?.email || '',
    linkedin: user?.linkedin || '',
    location: user?.location || '',
    skills: user?.skills || [],
    interests: user?.interests || [],
  })
  const [loading, setLoading] = useState(false)

  const set = (key) => (e) => setForm(f => ({ ...f, [key]: e.target.value }))

  const toggleSkill = (skill) => {
    setForm(f => ({
      ...f,
      skills: f.skills.includes(skill)
        ? f.skills.filter(s => s !== skill)
        : [...f.skills, skill],
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    setLoading(false)
    onSave?.(form)
    toast.success('Profile updated!')
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="grid-2">
        <Input label="Full Name" name="name" value={form.name} onChange={set('name')} required placeholder="Your full name" />
        <Input label="Phone Number" name="phone" value={form.phone} onChange={set('phone')} placeholder="e.g. 0244123456" />
      </div>
      <div className="grid-2">
        <Input label="University" name="university" value={form.university} onChange={set('university')} placeholder="Your university" />
        <Input label="Programme" name="programme" value={form.programme} onChange={set('programme')} placeholder="e.g. BSc Computer Science" />
      </div>
      <div className="grid-2">
        <Input label="Location" name="location" value={form.location} onChange={set('location')} placeholder="e.g. Accra, Ghana" />
        <Input label="LinkedIn URL (optional)" name="linkedin" value={form.linkedin} onChange={set('linkedin')} placeholder="linkedin.com/in/yourname" />
      </div>

      <div>
        <label className="form-label">Skills</label>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 6 }}>
          {SKILLS.map(skill => (
            <button key={skill} type="button"
              onClick={() => toggleSkill(skill)}
              className={`btn btn-sm ${form.skills.includes(skill) ? 'btn-primary' : 'btn-outline'}`}
              style={{ padding: '5px 14px', fontSize: 12 }}>
              {skill}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 4 }}>
        {onCancel && <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>}
        <Button type="submit" loading={loading}>Save Changes</Button>
      </div>
    </form>
  )
}

export default ProfileForm
