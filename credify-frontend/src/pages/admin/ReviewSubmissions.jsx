import { useState } from 'react'
import { SkillTag } from '@/components/badge/RatingBadge'
import RatingBadge from '@/components/badge/RatingBadge'
import Modal from '@/components/common/Modal'
import Button from '@/components/common/Button'
import TextArea from '@/components/common/TextArea'
import toast from 'react-hot-toast'
import { FileText, ExternalLink, Calendar } from 'lucide-react'

const MOCK_SUBMISSIONS = [
  { id: 1, student: 'Annastasia Amarachi', project: 'Social Media Campaign Design', skill: 'Marketing', company: 'AdVantage Ghana', submittedAt: 'Apr 12, 2025', method: 'File Upload', status: 'Pending', rating: null, feedback: '' },
  { id: 2, student: 'Kwame Asante',        project: 'Build a REST API with Node.js', skill: 'IT',       company: 'TechBridge Ltd',   submittedAt: 'Apr 14, 2025', method: 'Link',        status: 'Pending', rating: null, feedback: '' },
  { id: 3, student: 'Ama Boateng',         project: 'Financial Report Analysis',     skill: 'Finance',  company: 'Fidelity Consult', submittedAt: 'Apr 10, 2025', method: 'File Upload', status: 'Rated',   rating: 'green', feedback: 'Excellent analysis with clear insights.' },
  { id: 4, student: 'Kojo Mensah',         project: 'UI/UX Redesign of Mobile App', skill: 'Design',   company: 'Konnect Apps',     submittedAt: 'Apr 16, 2025', method: 'Link',        status: 'Pending', rating: null, feedback: '' },
]

const RATING_OPTIONS = [
  { key: 'green',  label: '🟢 Excellent',            points: 3, cls: 'pill-green' },
  { key: 'yellow', label: '🟡 Satisfactory',          points: 2, cls: 'pill-yellow' },
  { key: 'red',    label: '🔴 Needs Improvement',     points: 1, cls: 'pill-red' },
]

const ReviewSubmissions = () => {
  const [submissions, setSubmissions] = useState(MOCK_SUBMISSIONS)
  const [filter, setFilter] = useState('All')
  const [reviewModal, setReviewModal] = useState(null)
  const [selectedRating, setSelectedRating] = useState('')
  const [feedback, setFeedback] = useState('')
  const [loading, setLoading] = useState(false)

  const shown = filter === 'All' ? submissions : submissions.filter(s => s.status === filter)

  const openReview = (sub) => {
    setReviewModal(sub)
    setSelectedRating(sub.rating || '')
    setFeedback(sub.feedback || '')
  }

  const handleSubmitRating = async () => {
    if (!selectedRating) { toast.error('Please select a rating'); return }
    if (!feedback.trim()) { toast.error('Please provide written feedback'); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 900))
    setSubmissions(ss => ss.map(s =>
      s.id === reviewModal.id
        ? { ...s, rating: selectedRating, feedback, status: 'Rated' }
        : s
    ))
    setLoading(false)
    setReviewModal(null)
    toast.success('Rating submitted! Badge will be issued automatically.')
  }

  return (
    <div className="animate-fade-up">
      <div className="dash-header">
        <h1>Review Submissions</h1>
        <p>Rate student submissions. Ratings are private — only the student can see their rating and feedback.</p>
      </div>

      {/* Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14, marginBottom: 28 }}>
        {[
          ['⏳', 'Pending Review', submissions.filter(s => s.status === 'Pending').length, '#fef9c3', '#b45309'],
          ['✅', 'Rated', submissions.filter(s => s.status === 'Rated').length, '#dcfce7', '#166534'],
          ['📋', 'Total', submissions.length, '#dbeafe', '#1d4ed8'],
        ].map(([icon, label, count, bg, color]) => (
          <div key={label} style={{ background: bg, borderRadius: 12, padding: '18px', textAlign: 'center', border: '1px solid rgba(0,0,0,0.06)' }}>
            <div style={{ fontSize: 24, marginBottom: 4 }}>{icon}</div>
            <div style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 26, fontWeight: 800, color }}>{count}</div>
            <div style={{ fontSize: 12.5, color, fontWeight: 600 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
        {['All', 'Pending', 'Rated'].map(f => (
          <button key={f} className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setFilter(f)} style={{ borderRadius: 20 }}>{f}</button>
        ))}
      </div>

      {/* List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {shown.map(sub => (
          <div key={sub.id} className="card" style={{ padding: '22px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 14, flexWrap: 'wrap' }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
                  <SkillTag skill={sub.skill} />
                  {sub.rating
                    ? <RatingBadge rating={sub.rating} />
                    : <span className="pill pill-yellow">Pending Review</span>}
                </div>
                <h3 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 16, fontWeight: 700, color: '#0d1f35', marginBottom: 4 }}>{sub.project}</h3>
                <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 12.5, color: '#7a9ec0' }}>👤 {sub.student}</span>
                  <span style={{ fontSize: 12.5, color: '#7a9ec0' }}>🏢 {sub.company}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12.5, color: '#7a9ec0' }}>
                    <Calendar size={11} /> {sub.submittedAt}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12.5, color: '#7a9ec0' }}>
                    <FileText size={11} /> {sub.method}
                  </span>
                </div>
                {sub.feedback && (
                  <div style={{ marginTop: 10, padding: '10px 12px', background: '#f0fdf4', borderRadius: 8, borderLeft: '3px solid #0d7a52', fontSize: 13, color: '#166534' }}>
                    {sub.feedback}
                  </div>
                )}
              </div>
              <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                {sub.method === 'Link' && (
                  <button className="btn btn-ghost btn-sm" style={{ padding: '7px 10px' }}>
                    <ExternalLink size={13} />
                  </button>
                )}
                <Button size="sm"
                  variant={sub.status === 'Rated' ? 'outline' : 'primary'}
                  onClick={() => openReview(sub)}>
                  {sub.status === 'Rated' ? 'Edit Rating' : 'Rate Now →'}
                </Button>
              </div>
            </div>
          </div>
        ))}
        {shown.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: '#7a9ec0', fontSize: 14 }}>
            <div style={{ fontSize: 40, marginBottom: 10 }}>📭</div>
            No submissions in this category.
          </div>
        )}
      </div>

      {/* Review Modal */}
      <Modal isOpen={!!reviewModal} onClose={() => setReviewModal(null)} title="Rate Submission" size="md"
        footer={
          <>
            <Button variant="outline" onClick={() => setReviewModal(null)}>Cancel</Button>
            <Button loading={loading} onClick={handleSubmitRating}>Submit Rating & Issue Badge</Button>
          </>
        }>
        {reviewModal && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Submission info */}
            <div style={{ background: '#f0f7ff', borderRadius: 10, padding: '16px 18px' }}>
              <div style={{ fontWeight: 700, fontSize: 14.5, color: '#0d1f35', marginBottom: 4 }}>{reviewModal.project}</div>
              <div style={{ fontSize: 13, color: '#4a6080' }}>👤 {reviewModal.student} · 🏢 {reviewModal.company}</div>
            </div>

            {/* View submission */}
            <div style={{ padding: '14px 16px', background: '#fff', borderRadius: 10, border: '1px solid #e1ecf8', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5, color: '#0d1f35' }}>
                <FileText size={15} color="#1565c0" />
                Submitted via {reviewModal.method}
              </div>
              <button className="btn btn-ghost btn-sm" style={{ color: '#1565c0' }}>
                <ExternalLink size={13} /> View Work
              </button>
            </div>

            {/* Rating selection */}
            <div>
              <label className="form-label" style={{ marginBottom: 10 }}>Performance Rating <span style={{ color: '#ef4444' }}>*</span></label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {RATING_OPTIONS.map(r => (
                  <label key={r.key} style={{
                    display: 'flex', alignItems: 'center', gap: 14,
                    padding: '14px 16px', borderRadius: 10, cursor: 'pointer',
                    border: `1.5px solid ${selectedRating === r.key ? '#1565c0' : '#c3d8f0'}`,
                    background: selectedRating === r.key ? '#f0f7ff' : '#fff',
                    transition: 'all 0.15s',
                  }}>
                    <input type="radio" name="rating" value={r.key}
                      checked={selectedRating === r.key}
                      onChange={() => setSelectedRating(r.key)}
                      style={{ accentColor: '#1565c0' }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 700, color: '#0d1f35' }}>{r.label}</div>
                    </div>
                    <span className={`pill ${r.cls}`}>{r.points} pts</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Feedback */}
            <TextArea
              label="Written Feedback"
              name="feedback"
              placeholder="Provide specific, constructive feedback on the student's work. This is private — only they can see it."
              value={feedback}
              onChange={e => setFeedback(e.target.value)}
              rows={4}
              required
            />

            <div style={{ background: '#fef9c3', borderRadius: 8, padding: '10px 14px', fontSize: 12.5, color: '#854d0e' }}>
              🏅 Submitting this rating will automatically issue a badge to the student.
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default ReviewSubmissions
