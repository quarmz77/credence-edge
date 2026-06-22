import { useCourseStore } from '@/store/courseStore'

const useCourses = () => {
  const { courses, myCourses, loading, setCourses, setMyCourses, updateProgress } = useCourseStore()
  return { courses, myCourses, loading, setCourses, setMyCourses, updateProgress }
}

export default useCourses
