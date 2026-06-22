import { useState } from 'react'
import { PlayCircle, FileText, ExternalLink, CheckCircle } from 'lucide-react'
import Button from '@/components/common/Button'

const MOCK_LESSONS = [
  { id: 1, title: 'Introduction & Overview', type: 'video', duration: '8m', completed: true },
  { id: 2, title: 'Core Concepts Explained', type: 'video', duration: '12m', completed: true },
  { id: 3, title: 'Reading Material', type: 'pdf', duration: '15m', completed: false },
  { id: 4, title: 'Practical Exercise', type: 'link', duration: '20m', completed: false },
  { id: 5, title: 'Quiz & Assessment', type: 'video', duration: '10m', completed: false },
]

const typeIcon = (type) => {
  if (type === 'pdf') return <FileText size={14} />
  if (type === 'link') return <ExternalLink size={14} />
  return <PlayCircle size={14} />
}

const CoursePlayer = ({ course, onComplete }) => {
  const [active, setActive] = useState(0)
  const [completed, setCompleted] = useState(new Set([0, 1]))

  const markDone = (idx) => {
    const next = new Set(completed)
    next.add(idx)
    setCompleted(next)
    if (next.size === MOCK_LESSONS.length) onComplete?.()
  }

  const lesson = MOCK_LESSONS[active]

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 20, height: '100%' }}>
      {/* Player area */}
      <div>
        <div style={{
          background: 'linear-gradient(135deg,#0a1628,#0a3d2a)',
          borderRadius: 14, aspectRatio: '16/9',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          marginBottom: 20, position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ fontSize: 56, marginBottom: 14 }}>
            {lesson.type === 'pdf' ? '📄' : lesson.type === 'link' ? '🔗' : '▶️'}
          </div>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>
            {lesson.type === 'video' ? 'Video lesson' : lesson.type === 'pdf' ? 'PDF reading' : 'External resource'}
          </p>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12, marginTop: 4 }}>
            Connect backend to stream real content
          </p>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
          <div>
            <h2 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 20, fontWeight: 700, marginBottom: 4 }}>
              {lesson.title}
            </h2>
            <p style={{ fontSize: 13, color: '#7a9ec0' }}>
              Lesson {active + 1} of {MOCK_LESSONS.length} · {lesson.duration}
            </p>
          </div>
          {!completed.has(active) && (
            <Button size="sm" onClick={() => markDone(active)}>Mark Complete ✓</Button>
          )}
          {completed.has(active) && (
            <span className="pill pill-green"><CheckCircle size={12} /> Done</span>
          )}
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <Button variant="outline" size="sm" disabled={active === 0} onClick={() => setActive(a => a - 1)}>← Previous</Button>
          <Button size="sm" disabled={active === MOCK_LESSONS.length - 1} onClick={() => { markDone(active); setActive(a => a + 1) }}>Next →</Button>
        </div>
      </div>

      {/* Sidebar */}
      <div className="card" style={{ padding: '20px', height: 'fit-content' }}>
        <h4 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 14, fontWeight: 700, marginBottom: 14 }}>
          Course Content
        </h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {MOCK_LESSONS.map((l, i) => (
            <button key={l.id} onClick={() => setActive(i)} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '10px 12px', borderRadius: 8, border: 'none', cursor: 'pointer',
              background: active === i ? 'linear-gradient(135deg,rgba(15,52,96,0.08),rgba(13,122,82,0.08))' : 'transparent',
              borderLeft: active === i ? '3px solid #1565c0' : '3px solid transparent',
              textAlign: 'left', transition: 'all 0.15s',
            }}>
              <span style={{ color: completed.has(i) ? '#0d7a52' : '#7a9ec0', flexShrink: 0 }}>
                {completed.has(i) ? <CheckCircle size={14} /> : typeIcon(l.type)}
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: 12.5, fontWeight: active === i ? 700 : 500, color: active === i ? '#0d1f35' : '#4a6080', lineHeight: 1.3 }}>{l.title}</p>
                <p style={{ fontSize: 11, color: '#7a9ec0', marginTop: 2 }}>{l.duration}</p>
              </div>
            </button>
          ))}
        </div>

        <div style={{ marginTop: 16, padding: '12px', background: '#f0f7ff', borderRadius: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <span style={{ fontSize: 12, color: '#4a6080' }}>Progress</span>
            <span style={{ fontSize: 12, fontWeight: 700, color: '#1565c0' }}>
              {Math.round((completed.size / MOCK_LESSONS.length) * 100)}%
            </span>
          </div>
          <div style={{ height: 5, background: '#c3d8f0', borderRadius: 3 }}>
            <div style={{
              width: `${(completed.size / MOCK_LESSONS.length) * 100}%`,
              height: '100%', borderRadius: 3,
              background: 'linear-gradient(90deg,#0f3460,#0d7a52)',
              transition: 'width 0.4s',
            }} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default CoursePlayer
