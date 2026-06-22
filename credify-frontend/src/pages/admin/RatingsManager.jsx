import { useState } from 'react'
import { SkillTag } from '@/components/badge/RatingBadge'
import RatingBadge from '@/components/badge/RatingBadge'
import Button from '@/components/common/Button'
import toast from 'react-hot-toast'
import { calculateScore } from '@/utils/calculateScore'
import { Calendar, TrendingUp } from 'lucide-react'

const MOCK_RATED = [
  { id: 1, student: 'Annastasia Amarachi', project: 'Social Media Campaign Design', skill: 'Marketing', rating: 'green',  date: 'Apr 12, 2025', feedback: 'Excellent creative strategy with strong visuals and well-structured captions.' },
  { id: 2, student: 'Kwame Asante',        project: 'Build a REST API with Node.js', skill: 'IT',       rating: 'green',  date: 'Apr 14, 2025', feedback: 'Clean, well-documented code. Auth flow was solid and tests were thorough.' },
  { id: 3, student: 'Ama Boateng',         project: 'Financial Report Analysis',     skill: 'Finance',  rating: 'yellow', date: 'Apr 10, 2025', feedback: 'Good analysis but key recommendations lacked supporting data references.' },
  { id: 4, student: 'Kojo Mensah',         project: 'UI/UX Redesign of Mobile App', skill: 'Design',   rating: 'green',  date: 'Apr 16, 2025', feedback: 'Outstanding Figma work. Accessibility considerations were particularly impressive.' },
  { id: 5, student: 'Efua Darko',          project: 'Content Writing — Blog Series', skill: 'Writing',  rating: 'red',    date: 'Apr 8, 2025',  feedback: 'Articles lacked SEO structure and citations. Research depth needs improvement.' },
]

const SUMMARY = {
  green:  MOCK_RATED.filter(r => r.rating === 'green').length,
  yellow: MOCK_RATED.filter(r => r.rating === 'yellow').length,
  red:    MOCK_RATED.filter(r => r.rating === 'red').length,
}

const RatingsManager = () => {
  const [filter, setFilter] = useState('All')
  const [ratings, setRatings] = useState(MOCK_RATED)
  const [editModal, setEditModal] = useState(null)
  const [newRating, setNewRating] = useState('')
  const [newFeedback, setNewFeedback] = useState('')
  const [loading, setLoading] = useState(false)

  const score = calculateScore(SUMMARY)

  const shown = filter === 'All' ? ratings : ratings.filter(r => r.rating === filter)

  const openEdit = (r) => {
    setEditModal(r)
    setNewRating(r.rating)
    setNewFeedback(r.feedback)
  }

  const handleUpdate = async () => {
    if (!newRating) { toast.error('Select a rating'); return }
    if (!newFeedback.trim()) { toast.error('Feedback is required'); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 700))
    setRatings(rs => rs.map(r => r.id === editModal.id ? { ...r, rating: newRating, feedback: newFeedback } : r))
    setLoading(false)
    setEditModal(null)
    toast.success('Rating updated!')
  }

  return (
    <div className="animate-fade-up">
      <div className="dash-header">
        <h1>Ratings Manager</h1>
        <p>View and edit all issued ratings. Each rating affects the student's score and leaderboard rank.</p>
      </div>

      {/* Score overview */}
      <div style={{
        background: 'linear-gradient(135deg,#0a1628,#0a3d2a)',
        borderRadius: 16, padding: '24px 28px', marginBottom: 28,
        display: 'flex', alignItems: 'center', gap: 28, flexWrap: 'wrap',
      }}>
        <div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 4 }}>Score Formula</div>
          <div style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 15, color: 'rgba(255,255,255,0.85)' }}>
            (🟢×3) + (🟡×2) + (🔴×1)
          </div>
        </div>
        <div style={{ width: 1, height: 44, background: 'rgba(255,255,255,0.1)' }} />
        {[
          ['🟢', SUMMARY.green, 'Excellent', '#4ade80'],
          ['🟡', SUMMARY.yellow, 'Satisfactory', '#fde68a'],
          ['🔴', SUMMARY.red, 'Needs Impr.', '#fca5a5'],
        ].map(([emoji, count, label, color]) => (
          <div key={label} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 20, marginBottom: 2 }}>{emoji}</div>
            <div style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 24, fontWeight: 800, color }}>{count}</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)' }}>{label}</div>
          </div>
        ))}
        <div style={{ width: 1, height: 44, background: 'rgba(255,255,255,0.1)' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <TrendingUp size={20} color="#4dd9a8" />
          <div>
            <div style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 28, fontWeight: 800, color: '#fff' }}>{score}</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)' }}>Total Score Points</div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
        {['All', 'green', 'yellow', 'red'].map(f => (
          <button key={f}
            className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setFilter(f)}
            style={{ borderRadius: 20, textTransform: 'capitalize' }}>
            {f === 'All' ? 'All Ratings' : f === 'green' ? '🟢 Excellent' : f === 'yellow' ? '🟡 Satisfactory' : '🔴 Needs Improvement'}
          </button>
        ))}
      </div>

      {/* Ratings list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {shown.map(r => (
          <div key={r.id} className="card" style={{ padding: '22px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 14, flexWrap: 'wrap' }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
                  <SkillTag skill={r.skill} />
                  <RatingBadge rating={r.rating} />
                </div>
                <h3 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 16, fontWeight: 700, color: '#0d1f35', marginBottom: 4 }}>{r.project}</h3>
                <div style={{ display: 'flex', gap: 14, marginBottom: 10 }}>
                  <span style={{ fontSize: 12.5, color: '#7a9ec0' }}>👤 {r.student}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12.5, color: '#7a9ec0' }}>
                    <Calendar size={11} /> {r.date}
                  </span>
                </div>
                <div style={{
                  padding: '10px 14px', background: '#f0f7ff',
                  borderRadius: 8, borderLeft: '3px solid #1565c0',
                  fontSize: 13.5, color: '#4a6080', lineHeight: 1.6,
                }}>
                  {r.feedback}
                </div>
              </div>
              <Button size="sm" variant="outline" onClick={() => openEdit(r)}>Edit Rating</Button>
            </div>
          </div>
        ))}
      </div>

      {/* Edit modal */}
      {editModal && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 1000,
          background: 'rgba(10,22,40,0.55)', backdropFilter: 'blur(4px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20,
        }} onClick={() => setEditModal(null)}>
          <div style={{
            background: '#fff', borderRadius: 18, width: '100%', maxWidth: 520,
            overflow: 'hidden', boxShadow: '0 24px 64px rgba(10,22,40,0.22)',
          }} onClick={e => e.stopPropagation()}>
            <div style={{ padding: '20px 28px', borderBottom: '1px solid #e1ecf8', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 18, fontWeight: 700 }}>Edit Rating</h2>
              <button onClick={() => setEditModal(null)} style={{ background: '#f0f7ff', border: 'none', borderRadius: 8, width: 32, height: 32, cursor: 'pointer', fontSize: 16, color: '#7a9ec0' }}>×</button>
            </div>
            <div style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div style={{ background: '#f0f7ff', borderRadius: 10, padding: '14px 16px' }}>
                <div style={{ fontWeight: 700, fontSize: 14, color: '#0d1f35', marginBottom: 2 }}>{editModal.project}</div>
                <div style={{ fontSize: 12.5, color: '#7a9ec0' }}>👤 {editModal.student}</div>
              </div>

              {/* Rating buttons */}
              <div>
                <label className="form-label" style={{ marginBottom: 10 }}>Rating</label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {[
                    { key: 'green',  label: '🟢 Excellent',          pts: 3 },
                    { key: 'yellow', label: '🟡 Satisfactory',        pts: 2 },
                    { key: 'red',    label: '🔴 Needs Improvement',   pts: 1 },
                  ].map(opt => (
                    <label key={opt.key} style={{
                      display: 'flex', alignItems: 'center', gap: 12,
                      padding: '12px 16px', borderRadius: 10, cursor: 'pointer',
                      border: `1.5px solid ${newRating === opt.key ? '#1565c0' : '#c3d8f0'}`,
                      background: newRating === opt.key ? '#f0f7ff' : '#fff',
                    }}>
                      <input type="radio" name="edit-rating" value={opt.key}
                        checked={newRating === opt.key} onChange={() => setNewRating(opt.key)}
                        style={{ accentColor: '#1565c0' }} />
                      <span style={{ flex: 1, fontSize: 14, fontWeight: 600 }}>{opt.label}</span>
                      <span className={`pill pill-${opt.key === 'green' ? 'green' : opt.key === 'yellow' ? 'yellow' : 'red'}`}>{opt.pts} pts</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Feedback */}
              <div className="form-group">
                <label className="form-label">Feedback</label>
                <textarea className="form-input" rows={4} value={newFeedback}
                  onChange={e => setNewFeedback(e.target.value)} style={{ resize: 'vertical' }} />
              </div>
            </div>
            <div style={{ padding: '16px 28px', borderTop: '1px solid #e1ecf8', display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <Button variant="outline" onClick={() => setEditModal(null)}>Cancel</Button>
              <Button loading={loading} onClick={handleUpdate}>Update Rating</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default RatingsManager
