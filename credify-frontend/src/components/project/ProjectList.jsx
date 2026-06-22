import ProjectCard from './ProjectCard'
import EmptyState from '@/components/common/EmptyState'
import { useNavigate } from 'react-router-dom'
import Button from '@/components/common/Button'

const ProjectList = ({ projects = [], onStart }) => {
  const navigate = useNavigate()

  if (!projects.length) return (
    <EmptyState
      icon="📌"
      title="No projects found"
      description="Try a different filter or check back later for new projects."
      action={<Button variant="outline" size="sm" onClick={() => navigate('/projects')}>Browse All</Button>}
    />
  )

  return (
    <div className="grid-2">
      {projects.map(p => (
        <ProjectCard key={p.id} project={p} onStart={onStart} />
      ))}
    </div>
  )
}

export default ProjectList
