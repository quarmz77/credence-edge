import { useState } from 'react'
import { SKILLS } from '@/utils/constants'
import CourseList from '@/components/course/CourseList'
import useCourses from '@/hooks/useCourses'
import toast from 'react-hot-toast'
import useAuth from '@/hooks/useAuth'
import { useNavigate } from 'react-router-dom'

const Courses = () => {
  const { courses, myCourses } = useCourses()
  const { isAuthenticated } = useAuth()
  const nav = useNavigate()
  const [filter, setFilter] = useState('All')

  const allSkills = ['All', ...SKILLS]
  const filtered = filter === 'All' ? courses : courses.filter(c => c.skill === filter)

  const handleEnroll = (course) => {
    if (!isAuthenticated) { nav('/register'); return }
    toast.success(`Enrolled in "${course.title}"!`)
    nav('/dashboard/courses')
  }

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '56px 40px' }}>
      <div style={{ marginBottom: 40 }}>
        <h1 className="section-title" style={{ marginBottom: 8 }}>Courses</h1>
        <p style={{ color: '#4a6080', fontSize: 15 }}>
          Short, focused courses. Complete for a <strong>free badge</strong>, or pay <strong>GHS 20</strong> for a verified certificate.
        </p>
      </div>

      {/* Info row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, marginBottom: 36 }}>
        {[
          ['🏅', 'Free Badges', 'Every completed course earns a downloadable skill badge for your portfolio.'],
          ['📜', 'Paid Certificates', 'Pay GHS 20 for a verified certificate with a unique ID after completion.'],
          ['🔒', 'Private Progress', 'Your course progress and completion is visible only to you.'],
        ].map(([icon, title, desc]) => (
          <div key={title} style={{ display: 'flex', gap: 14, padding: '18px', background: '#fff', borderRadius: 12, border: '1px solid #e1ecf8' }}>
            <span style={{ fontSize: 24, flexShrink: 0 }}>{icon}</span>
            <div>
              <div style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 14, fontWeight: 700, marginBottom: 4 }}>{title}</div>
              <div style={{ fontSize: 12.5, color: '#4a6080', lineHeight: 1.55 }}>{desc}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 28 }}>
        {allSkills.map(s => (
          <button key={s}
            className={`btn btn-sm ${filter === s ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setFilter(s)}
            style={{ borderRadius: 20 }}>
            {s}
          </button>
        ))}
      </div>

      <p style={{ fontSize: 13.5, color: '#7a9ec0', marginBottom: 20 }}>
        Showing <strong style={{ color: '#0d1f35' }}>{filtered.length}</strong> courses
      </p>

      <CourseList courses={filtered} myCourses={myCourses} onEnroll={handleEnroll} />
    </div>
  )
}

export default Courses
