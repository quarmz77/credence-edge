import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MOCK_PROJECTS, SKILLS } from '@/utils/constants'
import ProjectList from '@/components/project/ProjectList'
import Modal from '@/components/common/Modal'
import ProjectSubmissionForm from '@/components/project/ProjectSubmissionForm'
import useAuth from '@/hooks/useAuth'
import useProjects from '@/hooks/useProjects'
import toast from 'react-hot-toast'

const Projects = () => {
  const { isAuthenticated } = useAuth()
  const { filtered, filter, setFilter, startProject } = useProjects()
  const [selected, setSelected] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const nav = useNavigate()

  const allSkills = ['All', ...SKILLS]

  const handleStart = (project) => {
    if (!isAuthenticated) { nav('/register'); return }
    const result = startProject(project)
    if (result?.already) {
      toast('Already in My Projects', { icon: 'ℹ️' })
    } else {
      toast.success(`"${project.title}" added to My Projects!`)
    }
    setSelected(project)
    setShowModal(true)
  }

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '56px 40px' }}>
      {/* Header */}
      <div style={{ marginBottom: 40 }}>
        <h1 className="section-title" style={{ marginBottom: 8 }}>Browse Projects</h1>
        <p style={{ color: '#4a6080', fontSize: 15 }}>
          Real micro-projects from verified companies. Your selection is completely private.
        </p>
      </div>

      {/* Privacy notice */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 12,
        background: 'linear-gradient(135deg,rgba(15,52,96,0.05),rgba(13,122,82,0.05))',
        border: '1px solid #c3d8f0', borderRadius: 12, padding: '14px 20px', marginBottom: 32,
      }}>
        <span style={{ fontSize: 20 }}>🔒</span>
        <p style={{ fontSize: 13.5, color: '#4a6080', lineHeight: 1.6 }}>
          <strong style={{ color: '#0d1f35' }}>Privacy guaranteed:</strong> No one can see who selected a project, other submissions, or reviews. Only the project status is public.
        </p>
      </div>

      {/* Skill Filters */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 32 }}>
        {allSkills.map(s => (
          <button key={s}
            className={`btn btn-sm ${filter === s ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setFilter(s)}
            style={{ borderRadius: 20 }}>
            {s}
          </button>
        ))}
      </div>

      {/* Results count */}
      <p style={{ fontSize: 13.5, color: '#7a9ec0', marginBottom: 20 }}>
        Showing <strong style={{ color: '#0d1f35' }}>{filtered.length}</strong> projects
        {filter !== 'All' ? ` in ${filter}` : ''}
      </p>

      <ProjectList projects={filtered} onStart={handleStart} />

      {/* Submission Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Submit Your Work"
        size="md"
      >
        <ProjectSubmissionForm
          project={selected}
          onSuccess={() => { setShowModal(false); nav('/dashboard/projects') }}
          onCancel={() => setShowModal(false)}
        />
      </Modal>
    </div>
  )
}

export default Projects
