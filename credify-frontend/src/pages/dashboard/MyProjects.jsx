import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useProjects from '@/hooks/useProjects'
import { SkillTag } from '@/components/badge/RatingBadge'
import RatingBadge from '@/components/badge/RatingBadge'
import ProjectReviewCard from '@/components/project/ProjectReviewCard'
import Modal from '@/components/common/Modal'
import ProjectSubmissionForm from '@/components/project/ProjectSubmissionForm'
import EmptyState from '@/components/common/EmptyState'
import Button from '@/components/common/Button'
import { Clock } from 'lucide-react'

const STATUS_PILL = {
  'In Progress': 'pill-yellow',
  'Submitted':   'pill-blue',
  'Reviewed':    'pill-green',
}

const MyProjects = () => {
  const { myProjects } = useProjects()
  const [selected, setSelected] = useState(null)
  const [filter, setFilter] = useState('All')
  const nav = useNavigate()

  const filters = ['All', 'In Progress', 'Submitted', 'Reviewed']
  const shown = filter === 'All' ? myProjects : myProjects.filter(p => p.status === filter)

  return (
    <div className="animate-fade-up">
      <div className="dash-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h1>My Projects</h1>
            <p>Track all your project progress and reviewer feedback.</p>
          </div>
          <Button size="sm" onClick={() => nav('/projects')}>+ Find New Project</Button>
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
        {filters.map(f => (
          <button key={f}
            className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setFilter(f)}
            style={{ borderRadius: 20 }}>
            {f}
            <span style={{ marginLeft: 4, opacity: 0.75, fontSize: 11 }}>
              ({f === 'All' ? myProjects.length : myProjects.filter(p => p.status === f).length})
            </span>
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <EmptyState
          icon="📌"
          title="No projects here"
          description={filter === 'All'
            ? 'You haven\'t started any projects yet. Browse the project board and pick one!'
            : `No projects with status "${filter}".`}
          action={<Button onClick={() => nav('/projects')}>Browse Projects →</Button>}
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {shown.map(p => (
            <div key={p.id} className="card" style={{ padding: '26px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, flexWrap: 'wrap' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', gap: 8, marginBottom: 10, flexWrap: 'wrap' }}>
                    <SkillTag skill={p.skill} />
                    <span className={`pill ${STATUS_PILL[p.status] || 'pill-gray'}`}>{p.status}</span>
                    {p.rating && <RatingBadge rating={p.rating} />}
                  </div>
                  <h3 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 18, fontWeight: 700, color: '#0d1f35', marginBottom: 4 }}>{p.title}</h3>
                  <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: 12.5, color: '#7a9ec0' }}>🏢 {p.company}</span>
                    {p.submittedAt && (
                      <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12.5, color: '#7a9ec0' }}>
                        <Clock size={11} /> Submitted {p.submittedAt}
                      </span>
                    )}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                  {p.status === 'In Progress' && (
                    <Button size="sm" onClick={() => setSelected(p)}>Submit Work →</Button>
                  )}
                  {p.status === 'Reviewed' && p.rating && (
                    <Button size="sm" variant="outline" onClick={() => nav('/dashboard/badges')}>View Badge →</Button>
                  )}
                </div>
              </div>

              {(p.status === 'Reviewed' || p.feedback) && (
                <ProjectReviewCard submission={p} />
              )}

              {p.status === 'Submitted' && (
                <div style={{ marginTop: 14, padding: '12px 16px', background: '#dbeafe', borderRadius: 8, fontSize: 13, color: '#1d4ed8' }}>
                  ⏳ Your submission is under review. You'll be notified when rated.
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title="Submit Your Work">
        <ProjectSubmissionForm
          project={selected}
          onSuccess={() => setSelected(null)}
          onCancel={() => setSelected(null)}
        />
      </Modal>
    </div>
  )
}

export default MyProjects
