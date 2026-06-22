import { useState } from 'react'
import useCourses from '@/hooks/useCourses'
import { SkillTag } from '@/components/badge/RatingBadge'
import EmptyState from '@/components/common/EmptyState'
import Modal from '@/components/common/Modal'
import CoursePlayer from '@/components/course/CoursePlayer'
import Button from '@/components/common/Button'
import { useNavigate } from 'react-router-dom'
import { BookOpen, Clock, CheckCircle } from 'lucide-react'
import toast from 'react-hot-toast'

const MyCourses = () => {
  const { myCourses, updateProgress } = useCourses()
  const [playing, setPlaying] = useState(null)
  const [filter, setFilter] = useState('All')
  const nav = useNavigate()

  const filters = ['All', 'In Progress', 'Completed']
  const shown = filter === 'All' ? myCourses : myCourses.filter(c => c.status === filter)

  const handleComplete = (course) => {
    updateProgress(course.id, 100)
    setPlaying(null)
    toast.success(`"${course.title}" completed! Badge earned 🏅`)
  }

  return (
    <div className="animate-fade-up">
      <div className="dash-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h1>My Courses</h1>
            <p>Track your enrolled courses and earn badges upon completion.</p>
          </div>
          <Button size="sm" onClick={() => nav('/courses')}>+ Browse Courses</Button>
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
              ({f === 'All' ? myCourses.length : myCourses.filter(c => c.status === f).length})
            </span>
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <EmptyState
          icon="📚"
          title="No courses here"
          description="Enrol in a course to start building skills and earning badges."
          action={<Button onClick={() => nav('/courses')}>Browse Courses →</Button>}
        />
      ) : (
        <div className="grid-2" style={{ gap: 18 }}>
          {shown.map(c => (
            <div key={c.id} className="card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                <SkillTag skill={c.skill} />
                {c.status === 'Completed'
                  ? <span className="pill pill-green"><CheckCircle size={11} /> Completed</span>
                  : <span className="pill pill-yellow">In Progress</span>}
              </div>

              <h3 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 16, fontWeight: 700, color: '#0d1f35', marginBottom: 8 }}>{c.title}</h3>

              <div style={{ display: 'flex', gap: 14, marginBottom: 16, flexWrap: 'wrap' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12.5, color: '#7a9ec0' }}>
                  <BookOpen size={12} /> {c.lessons} lessons
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12.5, color: '#7a9ec0' }}>
                  <Clock size={12} /> {c.duration}
                </span>
              </div>

              {/* Progress bar */}
              <div style={{ marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span style={{ fontSize: 12, color: '#4a6080' }}>Progress</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: '#1565c0' }}>{c.progress}%</span>
                </div>
                <div style={{ height: 7, background: '#e1ecf8', borderRadius: 4, overflow: 'hidden' }}>
                  <div style={{
                    width: `${c.progress}%`, height: '100%',
                    background: c.progress === 100
                      ? 'linear-gradient(90deg,#0d7a52,#1dbf86)'
                      : 'linear-gradient(90deg,#0f3460,#0d7a52)',
                    borderRadius: 4, transition: 'width 0.5s',
                  }} />
                </div>
              </div>

              <div style={{ display: 'flex', gap: 8 }}>
                <Button size="sm" block onClick={() => setPlaying(c)}
                  variant={c.status === 'Completed' ? 'outline' : 'primary'}>
                  {c.status === 'Completed' ? '↺ Review Course' : 'Continue →'}
                </Button>
                {c.status === 'Completed' && (
                  <Button size="sm" variant="outline" style={{ flexShrink: 0, whiteSpace: 'nowrap' }}
                    onClick={() => nav('/dashboard/certificates')}>
                    GHS 20 Cert
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Course player modal */}
      <Modal
        isOpen={!!playing}
        onClose={() => setPlaying(null)}
        title={playing?.title}
        size="xl"
      >
        {playing && (
          <CoursePlayer
            course={playing}
            onComplete={() => handleComplete(playing)}
          />
        )}
      </Modal>
    </div>
  )
}

export default MyCourses
