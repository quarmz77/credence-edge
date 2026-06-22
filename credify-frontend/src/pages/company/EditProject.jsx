import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Button from '@/components/common/Button'
import Input from '@/components/common/Input'
import TextArea from '@/components/common/TextArea'
import Select from '@/components/common/Select'
import toast from 'react-hot-toast'
import { SKILLS, MOCK_PROJECTS } from '@/utils/constants'
import { ArrowLeft, Trash2 } from 'lucide-react'
import Modal from '@/components/common/Modal'

const EditProject = () => {
  const { id } = useParams()
  const nav = useNavigate()
  const project = MOCK_PROJECTS.find(p => p.id === Number(id)) || MOCK_PROJECTS[0]

  const [loading, setLoading] = useState(false)
  const [deleteModal, setDeleteModal] = useState(false)
  const [form, setForm] = useState({
    title: project.title,
    description: project.description,
    skill: project.skill,
    instructions: 'Complete the project according to the brief provided. Submit your work as a PDF or via the link method.',
    duration: project.duration,
    type: project.type,
    submissionMethod: 'File Upload',
    status: project.status,
  })

  const set = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }))

  const handleSave = async (e) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 900))
    setLoading(false)
    toast.success('Project updated successfully!')
    nav('/company/projects')
  }

  const handleDelete = async () => {
    await new Promise(r => setTimeout(r, 600))
    toast.success('Project deleted.')
    nav('/company/projects')
  }

  return (
    <div className="animate-fade-up">
      <div className="dash-header">
        <button className="btn btn-ghost btn-sm" style={{ marginBottom: 8, padding: '6px 0', color: '#7a9ec0' }}
          onClick={() => nav('/company/projects')}>
          <ArrowLeft size={14} /> Back to Projects
        </button>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h1>Edit Project</h1>
            <p>Update your project details. Changes require re-approval if the project is live.</p>
          </div>
          <button className="btn btn-danger btn-sm" onClick={() => setDeleteModal(true)}>
            <Trash2 size={13} /> Delete Project
          </button>
        </div>
      </div>

      <form onSubmit={handleSave}>
        <div className="grid-2" style={{ gap: 24, alignItems: 'start' }}>
          <div className="card" style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: 18 }}>
            <h3 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 16, fontWeight: 700, marginBottom: 4 }}>Project Details</h3>
            <Input label="Project Title" name="title" value={form.title} onChange={set('title')} required />
            <TextArea label="Description" name="description" value={form.description} onChange={set('description')} rows={4} required />
            <Select label="Skill Category" name="skill" value={form.skill} onChange={set('skill')} options={SKILLS} required />
            <TextArea label="Instructions" name="instructions" value={form.instructions} onChange={set('instructions')} rows={5} required />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="card" style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: 18 }}>
              <h3 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 16, fontWeight: 700, marginBottom: 4 }}>Settings</h3>
              <Input label="Duration" name="duration" value={form.duration} onChange={set('duration')} required />
              <Select label="Project Type" name="type" value={form.type} onChange={set('type')} options={['Remote', 'In-Person', 'Hybrid']} />
              <Select label="Submission Method" name="submissionMethod" value={form.submissionMethod} onChange={set('submissionMethod')}
                options={['File Upload', 'Link (Google Docs / GitHub)', 'Email', 'In-Person']} />
              <Select label="Status" name="status" value={form.status} onChange={set('status')} options={['Open', 'Closed']} />
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              <Button type="submit" loading={loading} block>Save Changes →</Button>
              <Button type="button" variant="outline" onClick={() => nav('/company/projects')}>Cancel</Button>
            </div>
          </div>
        </div>
      </form>

      <Modal isOpen={deleteModal} onClose={() => setDeleteModal(false)} title="Delete Project"
        footer={
          <>
            <Button variant="outline" onClick={() => setDeleteModal(false)}>Cancel</Button>
            <Button variant="danger" onClick={handleDelete}>Yes, Delete</Button>
          </>
        }>
        <div style={{ textAlign: 'center', padding: '16px 0' }}>
          <div style={{ fontSize: 44, marginBottom: 14 }}>🗑️</div>
          <p style={{ fontSize: 15, color: '#0d1f35', fontWeight: 600, marginBottom: 8 }}>
            Delete "{project.title}"?
          </p>
          <p style={{ fontSize: 14, color: '#4a6080' }}>
            This action cannot be undone. The project will be removed permanently.
          </p>
        </div>
      </Modal>
    </div>
  )
}

export default EditProject
