import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MOCK_PROJECTS, SKILLS } from '@/utils/constants'
import { SkillTag } from '@/components/badge/RatingBadge'
import ProjectStatusBadge from '@/components/project/ProjectStatusBadge'
import Button from '@/components/common/Button'
import EmptyState from '@/components/common/EmptyState'
import { Plus, Pencil, Clock, MapPin } from 'lucide-react'

const CompanyProjects = () => {
  const nav = useNavigate()
  const [filter, setFilter] = useState('All')

  const projects = MOCK_PROJECTS.slice(0, 4)
  const shown = filter === 'All' ? projects : projects.filter(p => p.status === filter)

  return (
    <div className="animate-fade-up">
      <div className="dash-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h1>My Projects</h1>
            <p>Manage all your posted projects. All listings require admin approval.</p>
          </div>
          <Button onClick={() => nav('/company/projects/add')}>
            <Plus size={15} /> Add Project
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
        {['All', 'Open', 'Closed'].map(f => (
          <button key={f}
            className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setFilter(f)}
            style={{ borderRadius: 20 }}>
            {f}
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <EmptyState
          icon="📋"
          title="No projects yet"
          description="Post your first project to start receiving student submissions."
          action={<Button onClick={() => nav('/company/projects/add')}>Add Your First Project</Button>}
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {shown.map(p => (
            <div key={p.id} className="card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, flexWrap: 'wrap' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', gap: 8, marginBottom: 10, flexWrap: 'wrap' }}>
                    <SkillTag skill={p.skill} />
                    <ProjectStatusBadge status={p.status} />
                    <span className="pill pill-yellow">Pending Approval</span>
                  </div>
                  <h3 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 17, fontWeight: 700, color: '#0d1f35', marginBottom: 6 }}>{p.title}</h3>
                  <p style={{ fontSize: 13.5, color: '#4a6080', lineHeight: 1.6, marginBottom: 10 }}>{p.description}</p>
                  <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12.5, color: '#7a9ec0' }}>
                      <Clock size={12} /> {p.duration}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12.5, color: '#7a9ec0' }}>
                      <MapPin size={12} /> {p.type}
                    </span>
                  </div>
                </div>
                <button className="btn btn-outline btn-sm"
                  onClick={() => nav(`/company/projects/edit/${p.id}`)}>
                  <Pencil size={12} /> Edit
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default CompanyProjects
