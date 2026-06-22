import { useNavigate } from 'react-router-dom'
import useAuth from '@/hooks/useAuth'
import { MOCK_PROJECTS } from '@/utils/constants'
import { SkillTag } from '@/components/badge/RatingBadge'
import ProjectStatusBadge from '@/components/project/ProjectStatusBadge'
import Button from '@/components/common/Button'
import { Plus, FolderOpen, CheckCircle, Clock } from 'lucide-react'

const CompanyDashboard = () => {
  const { user } = useAuth()
  const nav = useNavigate()

  const myProjects = MOCK_PROJECTS.slice(0, 3)
  const open = myProjects.filter(p => p.status === 'Open').length
  const closed = myProjects.filter(p => p.status === 'Closed').length

  return (
    <div className="animate-fade-up">
      <div className="dash-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h1>Company Dashboard</h1>
            <p>Manage your projects and discover talented students.</p>
          </div>
          <Button onClick={() => nav('/company/projects/add')}>
            <Plus size={15} /> Add New Project
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="stat-grid" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>
        {[
          { label: 'Total Projects', value: myProjects.length, icon: <FolderOpen size={20} />, grad: 'linear-gradient(135deg,#1565c0,#42a5f5)' },
          { label: 'Open Projects', value: open, icon: <CheckCircle size={20} />, grad: 'linear-gradient(135deg,#0d7a52,#1dbf86)' },
          { label: 'Closed Projects', value: closed, icon: <Clock size={20} />, grad: 'linear-gradient(135deg,#7c3aed,#a78bfa)' },
        ].map(c => (
          <div key={c.label} className="stat-card" style={{ background: c.grad }}>
            <div style={{ marginBottom: 10 }}>{c.icon}</div>
            <div className="stat-card-value">{c.value}</div>
            <div className="stat-card-label">{c.label}</div>
          </div>
        ))}
      </div>

      {/* Approval notice */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 12,
        background: '#fef9c3', border: '1px solid #fde68a',
        borderRadius: 12, padding: '14px 18px', marginBottom: 24,
      }}>
        <span style={{ fontSize: 18 }}>⏳</span>
        <p style={{ fontSize: 13.5, color: '#854d0e' }}>
          <strong>All projects require admin approval</strong> before going live. Submitted projects are typically reviewed within 24 hours.
        </p>
      </div>

      {/* Project list */}
      <div className="card" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <h3 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 16, fontWeight: 700 }}>Your Projects</h3>
          <button className="btn btn-ghost btn-sm" onClick={() => nav('/company/projects')}>View all →</button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {myProjects.map((p, i) => (
            <div key={p.id} style={{
              display: 'flex', alignItems: 'center', gap: 14,
              padding: '14px 0',
              borderBottom: i < myProjects.length - 1 ? '1px solid #e1ecf8' : 'none',
            }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 4, flexWrap: 'wrap' }}>
                  <SkillTag skill={p.skill} />
                  <ProjectStatusBadge status={p.status} />
                </div>
                <div style={{ fontSize: 14.5, fontWeight: 600, color: '#0d1f35' }}>{p.title}</div>
                <div style={{ fontSize: 12, color: '#7a9ec0', marginTop: 2 }}>⏱ {p.duration} · 📍 {p.type}</div>
              </div>
              <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                <button className="btn btn-ghost btn-sm" onClick={() => nav(`/company/projects/edit/${p.id}`)}>Edit</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CompanyDashboard
