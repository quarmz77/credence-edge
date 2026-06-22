import CourseCard from './CourseCard'
import EmptyState from '@/components/common/EmptyState'

const CourseList = ({ courses = [], enrolledIds = [], progressMap = {}, onEnroll }) => {
  if (!courses.length) return (
    <EmptyState icon="📚" title="No courses available" description="Check back soon for new courses." />
  )

  return (
    <div className="grid-3">
      {courses.map(c => (
        <CourseCard
          key={c.id}
          course={c}
          enrolled={enrolledIds.includes(c.id)}
          progress={progressMap[c.id] || 0}
          onEnroll={onEnroll}
        />
      ))}
    </div>
  )
}

export default CourseList
