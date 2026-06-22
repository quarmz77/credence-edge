import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '@/components/common/Button'
import Input from '@/components/common/Input'
import TextArea from '@/components/common/TextArea'
import Select from '@/components/common/Select'
import toast from 'react-hot-toast'
import { SKILLS } from '@/utils/constants'
import { ArrowLeft, Info } from 'lucide-react'

const AddProject = () => {
  const nav = useNavigate()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    title: '', description: '', skill: '', instructions: '',
    duration: '', type: 'Remote', submissionMethod: 'File Upload',
  })
  const [errors, setErrors] = useState({})

  const set = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }))

  const validate = () => {
    const e = {}
    if (!form.title.trim()) e.title = 'Project title is required'
    if (!form.description.trim()) e.description = 'Description is required'
    if (!form.skill) e.skill = 'Please select a skill'
    if (!form.duration.trim()) e.duration = 'Duration is required'
    if (!form.instructions.trim()) e.instructions = 'Instructions are required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 1000))
    setLoading(false)
    toast.success('Project submitted for admin approval!')
    nav('/company/projects')
  }

  return (
    <div className="animate-fade-up">
      <div className="dash-header">
        <button className="btn btn-ghost btn-sm" style={{ marginBottom: 8, padding: '6px 0', color: '#7a9ec0' }}
          onClick={() => nav('/company/projects')}>
          <ArrowLeft size={14} /> Back to Projects
        </button>
        <h1>Add New Project</h1>
        <p>Fill in the details below. Your project will go live after admin approval.</p>
      </div>

      {/* Approval notice */}
      <div style={{
        display: 'flex', alignItems: 'flex-start', gap: 12,
        background: '#fef9c3', border: '1px solid #fde68a',
        borderRadius: 12, padding: '14px 18px', marginBottom: 28,
      }}>
        <Info size={16} color="#b45309" style={{ flexShrink: 0, marginTop: 1 }} />
        <p style={{ fontSize: 13.5, color: '#854d0e' }}>
          All projects are reviewed by the Credify admin team before going live to ensure quality and relevance.
          Typical review time is <strong>24 hours</strong>.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid-2" style={{ gap: 24, alignItems: 'start' }}>
          {/* Main fields */}
          <div className="card" style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: 18 }}>
            <h3 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 16, fontWeight: 700, marginBottom: 4 }}>Project Details</h3>

            <Input label="Project Title" name="title" value={form.title} onChange={set('title')}
              placeholder="e.g. Social Media Campaign Design" required error={errors.title} />

            <TextArea label="Description" name="description" value={form.description}
              onChange={set('description')} rows={4} required error={errors.description}
              placeholder="Brief overview of what the project involves and what deliverables are expected." />

            <Select label="Skill Category" name="skill" value={form.skill} onChange={set('skill')}
              options={SKILLS} required error={errors.skill} placeholder="Select a skill" />

            <TextArea label="Instructions" name="instructions" value={form.instructions}
              onChange={set('instructions')} rows={5} required error={errors.instructions}
              placeholder="Step-by-step instructions for students completing this project. Be specific about requirements, format, and any tools to use." />
          </div>

          {/* Settings */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="card" style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: 18 }}>
              <h3 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 16, fontWeight: 700, marginBottom: 4 }}>Project Settings</h3>

              <Input label="Duration" name="duration" value={form.duration} onChange={set('duration')}
                placeholder="e.g. 2 weeks" required error={errors.duration} />

              <Select label="Project Type" name="type" value={form.type} onChange={set('type')}
                options={['Remote', 'In-Person', 'Hybrid']} />

              <Select label="Submission Method" name="submissionMethod" value={form.submissionMethod}
                onChange={set('submissionMethod')}
                options={['File Upload', 'Link (Google Docs / GitHub)', 'Email', 'In-Person']} />
            </div>

            {/* Preview card */}
            <div className="card" style={{ padding: '22px', background: 'linear-gradient(135deg,rgba(15,52,96,0.05),rgba(13,122,82,0.05))', border: '1px solid #c3d8f0' }}>
              <h4 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 14, fontWeight: 700, marginBottom: 12 }}>Preview</h4>
              <div style={{ fontSize: 13.5, color: '#0d1f35', fontWeight: 700, marginBottom: 4 }}>{form.title || 'Project Title'}</div>
              <div style={{ fontSize: 12.5, color: '#4a6080', marginBottom: 10 }}>{form.description || 'Project description will appear here.'}</div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {form.skill && <span className="pill pill-blue">{form.skill}</span>}
                {form.duration && <span style={{ fontSize: 11.5, color: '#7a9ec0' }}>⏱ {form.duration}</span>}
                {form.type && <span style={{ fontSize: 11.5, color: '#7a9ec0' }}>📍 {form.type}</span>}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              <Button type="submit" loading={loading} block>Submit for Approval →</Button>
              <Button type="button" variant="outline" onClick={() => nav('/company/projects')}>Cancel</Button>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}

export default AddProject
