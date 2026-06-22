import { useNavigate } from 'react-router-dom'
import { MOCK_PROJECTS, MOCK_LEADERBOARD } from '@/utils/constants'
import { SkillTag } from '@/components/badge/RatingBadge'
import { Users, FolderOpen, CheckSquare, Award, Building2, FileText } from 'lucide-react'

const STAT_CARDS = [
  { label: 'Total Users',       value: '2,148', icon: <Users size={20} />,       grad: 'linear-gradient(135deg,#1565c0,#42a5f5)' },
  { label: 'Live Projects',     value: '38',    icon: <FolderOpen size={20} />,   grad: 'linear-gradient(135deg,#0d7a52,#1dbf86)' },
  { label: 'Pending Approvals', value: '7',     icon: <CheckSquare size={20} />,  grad: 'linear-gradient(135deg,#b45309,#f59e0b)' },
  { label: 'Badges Issued',     value: '412',   icon: <Award size={20} />,        grad: 'linear-gradient(135deg,#7c3aed,#a78bfa)' },
  { label: 'Companies',         value: '34',    icon: <Building2 size={20} />,    grad: 'linear-gradient(135deg,#0891b2,#38bdf8)' },
  { label: 'Certificates Sold', value: '96',    icon: <FileText size={20} />,     grad: 'linear-gradient(135deg,#be185d,#f472b6)' },
]

const PENDING_ACTIONS = [
  { label: '3 projects awaiting approval',   path: '/admin/projects',     color: '#fef9c3', border: '#fde68a', text: '#854d0e' },
  { label: '2 company profiles to verify',   path: '/admin/companies',    color: '#dbeafe', border: '#93c5fd', text: '#1d4ed8' },
  { label: '4 submissions awaiting rating',  path: '/admin/submissions',  color: '#f3e8ff', border: '#c4b5fd', text: '#6d28d9' },
  { label: '1 certificate pending approval', path: '/admin/certificates', color: '#dcfce7', border: '#86efac', text: '#166534' },
]

const AdminDashboard = () => {
  const nav = useNavigate()

  return (
    <div className="animate-fade-up">
      <div className="dash-header">
        <h1>Admin Dashboard</h1>
        <p>Full control of the Credify platform. Approve, review, rate and manage everything.</p>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, marginBottom: 28 }}>
        {STAT_CARDS.map(c => (
          <div key={c.label} className="stat-card" style={{ background: c.grad }}>
            <div style={{ marginBottom: 10 }}>{c.icon}</div>
            <div className="stat-card-value">{c.value}</div>
            <div className="stat-card-label">{c.label}</div>
          </div>
        ))}
      </div>

      <div className="grid-2" style={{ gap: 20, alignItems: 'start' }}>

        {/* Pending actions */}
        <div className="card" style={{ padding: '24px' }}>
          <h3 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 16, fontWeight: 700, marginBottom: 16 }}>
            ⚡ Actions Required
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {PENDING_ACTIONS.map(a => (
              <button key={a.label} onClick={() => nav(a.path)} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '13px 16px', borderRadius: 10,
                background: a.color, border: `1px solid ${a.border}`,
                cursor: 'pointer', textAlign: 'left', transition: 'transform 0.15s',
              }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateX(4px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'none'}
              >
                <span style={{ fontSize: 13.5, fontWeight: 600, color: a.text }}>{a.label}</span>
                <span style={{ fontSize: 12, color: a.text, opacity: 0.7 }}>Review →</span>
              </button>
            ))}
          </div>
        </div>

        {/* Quick nav */}
        <div className="card" style={{ padding: '24px' }}>
          <h3 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 16, fontWeight: 700, marginBottom: 16 }}>
            🗂 Control Panel
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {[
              ['📌', 'Manage Projects',    '/admin/projects'],
              ['👤', 'Manage Users',       '/admin/users'],
              ['📤', 'Review Submissions', '/admin/submissions'],
              ['⭐', 'Ratings Manager',    '/admin/ratings'],
              ['📜', 'Certificates',       '/admin/certificates'],
              ['🏢', 'Approve Companies',  '/admin/companies'],
            ].map(([icon, label, path]) => (
              <button key={label} onClick={() => nav(path)} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '14px 16px', borderRadius: 10,
                border: '1px solid #e1ecf8', background: '#fff',
                cursor: 'pointer', fontSize: 13.5, fontWeight: 600,
                color: '#0d1f35', transition: 'all 0.15s', textAlign: 'left',
              }}
                onMouseEnter={e => { e.currentTarget.style.background = '#f0f7ff'; e.currentTarget.style.borderColor = '#c3d8f0' }}
                onMouseLeave={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.borderColor = '#e1ecf8' }}
              >
                <span style={{ fontSize: 20 }}>{icon}</span>
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Recent projects */}
      <div className="card" style={{ padding: '24px', marginTop: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <h3 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 16, fontWeight: 700 }}>Recent Projects</h3>
          <button className="btn btn-ghost btn-sm" onClick={() => nav('/admin/projects')}>View all →</button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {MOCK_PROJECTS.slice(0, 4).map((p, i) => (
            <div key={p.id} style={{
              display: 'flex', alignItems: 'center', gap: 14,
              padding: '12px 0',
              borderBottom: i < 3 ? '1px solid #e1ecf8' : 'none',
            }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: '#0d1f35', marginBottom: 2 }}>{p.title}</div>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <SkillTag skill={p.skill} />
                  <span style={{ fontSize: 12, color: '#7a9ec0' }}>{p.company}</span>
                </div>
              </div>
              <span className={p.status === 'Open' ? 'pill pill-green' : 'pill pill-red'}>
                {p.status === 'Open' ? '🟢' : '🔴'} {p.status}
              </span>
              <span className="pill pill-yellow" style={{ fontSize: 10 }}>Pending</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
