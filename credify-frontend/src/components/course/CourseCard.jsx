import { SkillTag } from '@/components/badge/RatingBadge'
import { Clock, BookOpen } from 'lucide-react'
import Button from '@/components/common/Button'
import { useNavigate } from 'react-router-dom'
import useAuth from '@/hooks/useAuth'

const CourseCard = ({ course, onEnroll, enrolled = false, progress = 0 }) => {
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const handleEnroll = () => {
    if (!isAuthenticated) { navigate('/register'); return }
    onEnroll?.(course)
  }

  return (
    <div className="card card-hover" style={{ padding: '24px', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <SkillTag skill={course.skill} />
        <span className="pill pill-blue">Free Badge</span>
      </div>

      <h3 style={{
        fontFamily: "'Clash Display',sans-serif",
        fontSize: 16, fontWeight: 700, color: '#0d1f35',
        marginBottom: 8, flex: 1, lineHeight: 1.3,
      }}>{course.title}</h3>

      <p style={{ fontSize: 13.5, color: '#4a6080', lineHeight: 1.65, marginBottom: 16 }}>
        {course.description}
      </p>

      <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12.5, color: '#7a9ec0' }}>
          <BookOpen size={13} /> {course.lessons} lessons
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12.5, color: '#7a9ec0' }}>
          <Clock size={13} /> {course.duration}
        </span>
      </div>

      {enrolled && (
        <div style={{ marginBottom: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
            <span style={{ fontSize: 12, color: '#4a6080' }}>Progress</span>
            <span style={{ fontSize: 12, fontWeight: 700, color: '#1565c0' }}>{progress}%</span>
          </div>
          <div style={{ height: 6, background: '#e1ecf8', borderRadius: 3 }}>
            <div style={{
              width: `${progress}%`, height: '100%',
              background: 'linear-gradient(90deg,#0f3460,#0d7a52)',
              borderRadius: 3, transition: 'width 0.4s',
            }} />
          </div>
        </div>
      )}

      <div style={{ display: 'flex', gap: 8, marginTop: 'auto' }}>
        <Button size="sm" block onClick={handleEnroll}
          variant={enrolled ? (progress === 100 ? 'outline' : 'primary') : 'primary'}>
          {enrolled
            ? (progress === 100 ? '✓ Completed' : 'Continue →')
            : (isAuthenticated ? 'Enrol Free' : 'Sign Up to Enrol')}
        </Button>
        {enrolled && progress === 100 && (
          <Button size="sm" variant="outline" style={{ flexShrink: 0 }}>GHS 20 Cert</Button>
        )}
      </div>
    </div>
  )
}

export default CourseCard
