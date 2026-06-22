import { useState } from 'react'
import { MOCK_PROJECTS, SKILLS } from '@/utils/constants'
import { SkillTag } from '@/components/badge/RatingBadge'
import ProjectStatusBadge from '@/components/project/ProjectStatusBadge'
import Modal from '@/components/common/Modal'
import Button from '@/components/common/Button'
import toast from 'react-hot-toast'
import { CheckCircle, XCircle, Eye, Clock, MapPin } from 'lucide-react'

const APPROVAL_STATES = ['All', 'Pending', 'Approved', 'Rejected']

const ManageProjects = () => {
  const [filter, setFilter]       = useState('All')
  const [skillFilter, setSkillFilter] = useState('All')
  const [viewModal, setViewModal] = useState(null)
  const [projects, setProjects]   = useState(
    MOCK_PROJECTS.map(p => ({ ...p, approval: 'Pending' }))
  )

  const allSkills = ['All', ...SKILLS]

  const shown = projects.filter(p => {
    const approvalMatch = filter === 'All' || p.approval === filter
    const skillMatch    = skillFilter === 'All' || p.skill === skillFilter
    return approvalMatch && skillMatch
  })

  const approve = (id) => {
    setProjects(ps => ps.map(p => p.id === id ? { ...p, approval: 'Approved', status: 'Open' } : p))
    toast.success('Project approved and now live!')
    setViewModal(null)
  }

  const reject = (id) => {
    setProjects(ps => ps.map(p => p.id === id ? { ...p, approval: 'Rejected', status: 'Closed' } : p))
    toast.error('Project rejected.')
    setViewModal(null)
  }

  const approvalPill = { Pending: 'pill-yellow', Approved: 'pill-green', Rejected: 'pill-red' }

  return (
    <div className="animate-fade-up">
      <div className="dash-header">
        <h1>Manage Projects</h1>
        <p>Review and approve company-submitted projects before they go live.</p>
      </div>

      {/* Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14, marginBottom: 28 }}>
        {[
          ['⏳', 'Pending', projects.filter(p => p.approval === 'Pending').length, '#fef9c3', '#b45309'],
          ['✅', 'Approved', projects.filter(p => p.approval === 'Approved').length, '#dcfce7', '#166534'],
          ['❌', 'Rejected', projects.filter(p => p.approval === 'Rejected').length, '#fee2e2', '#991b1b'],
        ].map(([icon, label, count, bg, color]) => (
          <div key={label} style={{ background: bg, borderRadius: 12, padding: '18px', textAlign: 'center', border: '1px solid rgba(0,0,0,0.06)' }}>
            <div style={{ fontSize: 26, marginBottom: 4 }}>{icon}</div>
            <div style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 26, fontWeight: 800, color }}>{count}</div>
            <div style={{ fontSize: 12.5, color, fontWeight: 600 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
        {APPROVAL_STATES.map(f => (
          <button key={f} className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setFilter(f)} style={{ borderRadius: 20 }}>{f}</button>
        ))}
        <div style={{ width: 1, background: '#e1ecf8', margin: '0 4px' }} />
        {allSkills.slice(0, 5).map(s => (
          <button key={s} className={`btn btn-sm ${skillFilter === s ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setSkillFilter(s)} style={{ borderRadius: 20, fontSize: 12 }}>{s}</button>
        ))}
      </div>

      {/* Table */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '14px 24px', borderBottom: '1px solid #e1ecf8', display: 'grid', gridTemplateColumns: '1fr 100px 90px 130px 140px', gap: 12 }}>
          {['Project', 'Skill', 'Type', 'Status', 'Actions'].map(h => (
            <span key={h} style={{ fontSize: 11, fontWeight: 700, color: '#7a9ec0', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{h}</span>
          ))}
        </div>
        {shown.map((p, i) => (
          <div key={p.id} style={{
            padding: '16px 24px', borderBottom: i < shown.length - 1 ? '1px solid #e1ecf8' : 'none',
            display: 'grid', gridTemplateColumns: '1fr 100px 90px 130px 140px', gap: 12, alignItems: 'center',
            background: i % 2 === 0 ? '#fff' : '#fafcff',
          }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#0d1f35', marginBottom: 2 }}>{p.title}</div>
              <div style={{ fontSize: 12, color: '#7a9ec0' }}>🏢 {p.company}</div>
            </div>
            <SkillTag skill={p.skill} />
            <span style={{ fontSize: 12.5, color: '#4a6080' }}>{p.type}</span>
            <span className={`pill ${approvalPill[p.approval]}`}>{p.approval}</span>
            <div style={{ display: 'flex', gap: 6 }}>
              <button className="btn btn-ghost btn-sm" style={{ padding: '5px 8px' }} onClick={() => setViewModal(p)} title="View">
                <Eye size={13} />
              </button>
              {p.approval === 'Pending' && (
                <>
                  <button className="btn btn-sm" style={{ background: '#dcfce7', color: '#166534', border: 'none', padding: '5px 10px', borderRadius: 8, fontSize: 12 }}
                    onClick={() => approve(p.id)}>
                    <CheckCircle size={13} /> Approve
                  </button>
                  <button className="btn btn-sm" style={{ background: '#fee2e2', color: '#991b1b', border: 'none', padding: '5px 10px', borderRadius: 8, fontSize: 12 }}
                    onClick={() => reject(p.id)}>
                    <XCircle size={13} />
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* View modal */}
      <Modal isOpen={!!viewModal} onClose={() => setViewModal(null)} title="Project Details" size="md"
        footer={viewModal?.approval === 'Pending' && (
          <>
            <Button variant="danger" onClick={() => reject(viewModal.id)}>Reject</Button>
            <Button onClick={() => approve(viewModal.id)}>Approve & Go Live</Button>
          </>
        )}>
        {viewModal && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <SkillTag skill={viewModal.skill} />
              <ProjectStatusBadge status={viewModal.status} />
              <span className={`pill ${approvalPill[viewModal.approval]}`}>{viewModal.approval}</span>
            </div>
            <h3 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 20, fontWeight: 700 }}>{viewModal.title}</h3>
            <p style={{ fontSize: 14, color: '#4a6080', lineHeight: 1.7 }}>{viewModal.description}</p>
            <div style={{ display: 'flex', gap: 16 }}>
              <span style={{ fontSize: 13, color: '#7a9ec0' }}>🏢 {viewModal.company}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, color: '#7a9ec0' }}><Clock size={12} /> {viewModal.duration}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, color: '#7a9ec0' }}><MapPin size={12} /> {viewModal.type}</span>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default ManageProjects
