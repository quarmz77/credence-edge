import useProjects from '@/hooks/useProjects'
import { SkillTag } from '@/components/badge/RatingBadge'
import RatingBadge from '@/components/badge/RatingBadge'
import EmptyState from '@/components/common/EmptyState'
import { useNavigate } from 'react-router-dom'
import Button from '@/components/common/Button'
import { Clock, FileText, Link } from 'lucide-react'

const MySubmissions = () => {
  const { myProjects } = useProjects()
  const nav = useNavigate()

  const submitted = myProjects.filter(p => p.status === 'Submitted' || p.status === 'Reviewed')

  return (
    <div className="animate-fade-up">
      <div className="dash-header">
        <h1>My Submissions</h1>
        <p>All work you've submitted for review, along with feedback and ratings.</p>
      </div>

      {/* Privacy banner */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 12,
        background: '#f0fdf4', border: '1px solid #bbf7d0',
        borderRadius: 12, padding: '14px 18px', marginBottom: 24,
      }}>
        <span style={{ fontSize: 18 }}>🔒</span>
        <p style={{ fontSize: 13.5, color: '#166534' }}>
          <strong>Your submissions are private.</strong> Only you and the assigned reviewer can see your work, submissions and feedback.
        </p>
      </div>

      {submitted.length === 0 ? (
        <EmptyState
          icon="📤"
          title="No submissions yet"
          description="Start a project and submit your work to see it here."
          action={<Button onClick={() => nav('/dashboard/projects')}>Go to My Projects →</Button>}
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {submitted.map(p => (
            <div key={p.id} className="card" style={{ padding: '26px' }}>
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap', marginBottom: 16 }}>
                <div>
                  <div style={{ display: 'flex', gap: 8, marginBottom: 10, flexWrap: 'wrap' }}>
                    <SkillTag skill={p.skill} />
                    {p.rating
                      ? <RatingBadge rating={p.rating} />
                      : <span className="pill pill-blue">Under Review</span>}
                  </div>
                  <h3 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 17, fontWeight: 700, color: '#0d1f35', marginBottom: 4 }}>{p.title}</h3>
                  <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: 12.5, color: '#7a9ec0' }}>🏢 {p.company}</span>
                    {p.submittedAt && (
                      <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12.5, color: '#7a9ec0' }}>
                        <Clock size={11} /> {p.submittedAt}
                      </span>
                    )}
                  </div>
                </div>
                {p.status === 'Reviewed' && p.rating && (
                  <Button size="sm" variant="outline" onClick={() => nav('/dashboard/badges')}>View Badge 🏅</Button>
                )}
              </div>

              {/* Submission method */}
              <div style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '10px 14px', background: '#f0f7ff', borderRadius: 8,
                fontSize: 13, color: '#4a6080', marginBottom: 14,
              }}>
                <FileText size={13} />
                <span>Submitted via <strong>File Upload</strong> (PDF)</span>
              </div>

              {/* Feedback */}
              {p.feedback ? (
                <div style={{
                  padding: '16px 18px',
                  background: '#f0fdf4',
                  borderRadius: 10,
                  borderLeft: '3px solid #0d7a52',
                }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#0d7a52', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    Reviewer Feedback
                  </div>
                  <p style={{ fontSize: 14, color: '#0d1f35', lineHeight: 1.7 }}>{p.feedback}</p>
                </div>
              ) : (
                <div style={{
                  padding: '14px 16px', background: '#fef9c3',
                  borderRadius: 8, fontSize: 13.5, color: '#854d0e',
                }}>
                  ⏳ Your submission is currently being reviewed. You'll see feedback here once rated.
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default MySubmissions
