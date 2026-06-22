import { useNavigate } from 'react-router-dom'
import useAuth from '@/hooks/useAuth'
import SkillTag from '@/components/badge/RatingBadge'
import ProjectStatusBadge from './ProjectStatusBadge'
import Button from '@/components/common/Button'
import { Clock, MapPin, Building2 } from 'lucide-react'

const ProjectCard = ({ project, onStart }) => {
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const handleStart = () => {
    if (!isAuthenticated) { navigate('/register'); return }
    onStart?.(project)
  }

  return (
    <div className="card card-hover" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: 0 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
        <SkillTag skill={project.skill} />
        <ProjectStatusBadge status={project.status} />
      </div>

      <h3 style={{
        fontFamily: "'Clash Display', sans-serif",
        fontSize: 17, fontWeight: 700, color: '#0d1f35',
        marginBottom: 8, lineHeight: 1.3,
      }}>{project.title}</h3>

      <p style={{
        fontSize: 13.5, color: '#4a6080', lineHeight: 1.65,
        marginBottom: 16, flex: 1,
      }}>{project.description}</p>

      <div style={{ display: 'flex', gap: 16, marginBottom: 18, flexWrap: 'wrap' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12.5, color: '#7a9ec0' }}>
          <Building2 size={13} /> {project.company}
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12.5, color: '#7a9ec0' }}>
          <Clock size={13} /> {project.duration}
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12.5, color: '#7a9ec0' }}>
          <MapPin size={13} /> {project.type}
        </span>
      </div>

      <Button
        block
        size="sm"
        variant={project.status === 'Closed' ? 'ghost' : 'primary'}
        disabled={project.status === 'Closed'}
        onClick={handleStart}
      >
        {project.status === 'Closed'
          ? 'Project Closed'
          : isAuthenticated ? 'Start Project →' : 'Sign Up to Start →'}
      </Button>
    </div>
  )
}

export default ProjectCard
