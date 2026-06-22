import { useState } from 'react'
import Button from '@/components/common/Button'
import Input from '@/components/common/Input'
import TextArea from '@/components/common/TextArea'
import toast from 'react-hot-toast'
import { Upload, Link } from 'lucide-react'

const ProjectSubmissionForm = ({ project, onSuccess, onCancel }) => {
  const [method, setMethod] = useState('file')
  const [link, setLink] = useState('')
  const [notes, setNotes] = useState('')
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (method === 'link' && !link.trim()) { toast.error('Please enter a link'); return }
    if (method === 'file' && !file) { toast.error('Please upload a file'); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1000))
    setLoading(false)
    toast.success('Submission received!')
    onSuccess?.()
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ background: 'linear-gradient(135deg,rgba(15,52,96,0.05),rgba(13,122,82,0.05))', borderRadius: 12, padding: '16px 18px' }}>
        <p style={{ fontSize: 13.5, fontWeight: 700, color: '#0d1f35', marginBottom: 2 }}>{project?.title}</p>
        <p style={{ fontSize: 12.5, color: '#4a6080' }}>{project?.company}</p>
      </div>

      <div>
        <label className="form-label">Submission Method</label>
        <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
          {[
            { key: 'file', icon: <Upload size={14} />, label: 'File Upload' },
            { key: 'link', icon: <Link size={14} />, label: 'Link (Drive/GitHub)' },
          ].map(opt => (
            <button key={opt.key} type="button"
              onClick={() => setMethod(opt.key)}
              className={`btn btn-sm ${method === opt.key ? 'btn-primary' : 'btn-outline'}`}
              style={{ flex: 1 }}>
              {opt.icon} {opt.label}
            </button>
          ))}
        </div>
      </div>

      {method === 'file' && (
        <div className="form-group">
          <label className="form-label">Upload File <span style={{ color: '#ef4444' }}>*</span></label>
          <div style={{
            border: '2px dashed #c3d8f0', borderRadius: 10, padding: '28px',
            textAlign: 'center', cursor: 'pointer', background: '#f0f7ff',
            transition: 'border-color 0.15s',
          }}
            onDragOver={e => e.preventDefault()}
            onDrop={e => { e.preventDefault(); setFile(e.dataTransfer.files[0]) }}
            onClick={() => document.getElementById('file-input').click()}>
            <Upload size={24} color="#7a9ec0" style={{ margin: '0 auto 8px' }} />
            <p style={{ fontSize: 14, color: '#4a6080', marginBottom: 4 }}>
              {file ? file.name : 'Drag & drop or click to upload'}
            </p>
            <p style={{ fontSize: 12, color: '#7a9ec0' }}>PDF, Word, ZIP — max 10MB</p>
            <input id="file-input" type="file" style={{ display: 'none' }}
              accept=".pdf,.doc,.docx,.zip"
              onChange={e => setFile(e.target.files[0])} />
          </div>
        </div>
      )}

      {method === 'link' && (
        <Input
          label="Submission Link"
          name="link"
          type="url"
          placeholder="https://docs.google.com/... or https://github.com/..."
          value={link}
          onChange={e => setLink(e.target.value)}
          required
        />
      )}

      <TextArea
        label="Notes for Reviewer (optional)"
        name="notes"
        placeholder="Any context or notes about your submission..."
        value={notes}
        onChange={e => setNotes(e.target.value)}
        rows={3}
      />

      <div style={{ background: '#fef9c3', borderRadius: 8, padding: '10px 14px', fontSize: 12.5, color: '#854d0e' }}>
        🔒 Your submission is private. Only you and the assigned reviewer can see it.
      </div>

      <div style={{ display: 'flex', gap: 10 }}>
        <Button type="submit" loading={loading} style={{ flex: 1 }}>Submit Work</Button>
        <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
      </div>
    </form>
  )
}

export default ProjectSubmissionForm
