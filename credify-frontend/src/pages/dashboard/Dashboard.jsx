import { useNavigate } from 'react-router-dom'
import useAuth from '@/hooks/useAuth'
import useProjects from '@/hooks/useProjects'
import useLeaderboard from '@/hooks/useLeaderboard'
import { useUserStore } from '@/store/userStore'
import { calculateScore } from '@/utils/calculateScore'
import { SkillTag } from '@/components/badge/RatingBadge'

const STAT_CARDS = (projects, badges, rank, score) => [
  { label: 'Projects', value: projects, icon: '📌', grad: 'linear-gradient(135deg,#1565c0,#42a5f5)' },
  { label: 'Badges Earned', value: badges, icon: '🏅', grad: 'linear-gradient(135deg,#0d7a52,#1dbf86)' },
  { label: 'Your Rank', value: `#${rank}`, icon: '📊', grad: 'linear-gradient(135deg,#7c3aed,#a78bfa)' },
  { label: 'Total Score', value: `${score} pts`, icon: '⭐', grad: 'linear-gradient(135deg,#b45309,#f59e0b)' },
]

const Dashboard = () => {
  const { user } = useAuth()
  const { myProjects } = useProjects()
  const { userRank } = useLeaderboard()
  const { badges } = useUserStore()
  const nav = useNavigate()

  const score = calculateScore({ green: 5, yellow: 3, red: 2 })
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  const statusColor = {
    'Reviewed': 'pill-green',
    'Submitted': 'pill-blue',
    'In Progress': 'pill-yellow',
  }

  return (
    <div className="animate-fade-up">
      {/* Header */}
      <div className="dash-header">
        <h1>{greeting}, {user?.name?.split(' ')[0]} 👋</h1>
        <p>Here's your Credify progress at a glance.</p>
      </div>

      {/* Stat Cards */}
      <div className="stat-grid">
        {STAT_CARDS(myProjects.length, badges.length, userRank.rank, score).map(c => (
          <div key={c.label} className="stat-card" style={{ background: c.grad }}>
            <div className="stat-card-icon">{c.icon}</div>
            <div className="stat-card-value">{c.value}</div>
            <div className="stat-card-label">{c.label}</div>
          </div>
        ))}
      </div>

      {/* Body grid */}
      <div className="grid-2" style={{ gap: 20, alignItems: 'start' }}>

        {/* Active Projects */}
        <div className="card" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <h3 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 16, fontWeight: 700 }}>Active Projects</h3>
            <button className="btn btn-ghost btn-sm" onClick={() => nav('/dashboard/projects')}>View all →</button>
          </div>
          {myProjects.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '24px 0', color: '#7a9ec0', fontSize: 14 }}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>📌</div>
              No projects yet.{' '}
              <button className="btn btn-ghost btn-sm" style={{ color: '#1565c0', padding: '0 4px' }} onClick={() => nav('/projects')}>Browse projects →</button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {myProjects.map((p, i) => (
                <div key={p.id} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '12px 0',
                  borderBottom: i < myProjects.length - 1 ? '1px solid #e1ecf8' : 'none',
                }}>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: '#0d1f35', marginBottom: 2 }}>{p.title}</div>
                    <div style={{ fontSize: 12, color: '#7a9ec0' }}>{p.company}</div>
                  </div>
                  <span className={`pill ${statusColor[p.status] || 'pill-gray'}`}>{p.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Rating breakdown + quick actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

          {/* Rating */}
          <div className="card" style={{ padding: '24px' }}>
            <h3 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Rating Breakdown</h3>
            {[
              ['🟢 Excellent', 5, '#0d7a52'],
              ['🟡 Satisfactory', 3, '#b45309'],
              ['🔴 Needs Improvement', 2, '#991b1b'],
            ].map(([label, count, color], i) => (
              <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: i < 2 ? '1px solid #e1ecf8' : 'none' }}>
                <span style={{ fontSize: 13.5 }}>{label}</span>
                <span style={{ fontFamily: "'Clash Display',sans-serif", fontWeight: 800, color, fontSize: 20 }}>{count}</span>
              </div>
            ))}
            <div style={{ marginTop: 14, padding: '12px', background: 'linear-gradient(135deg,rgba(15,52,96,0.06),rgba(13,122,82,0.06))', borderRadius: 10, textAlign: 'center' }}>
              <div style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 24, fontWeight: 800, background: 'linear-gradient(135deg,#0f3460,#0d7a52)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{score} pts</div>
              <div style={{ fontSize: 12, color: '#7a9ec0' }}>Total Score</div>
            </div>
          </div>

          {/* Quick actions */}
          <div className="card" style={{ padding: '24px' }}>
            <h3 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 16, fontWeight: 700, marginBottom: 14 }}>Quick Actions</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                ['📌', 'Browse New Projects', '/projects'],
                ['📚', 'Explore Courses', '/courses'],
                ['🏅', 'View My Badges', '/dashboard/badges'],
                ['📜', 'Get a Certificate', '/dashboard/certificates'],
              ].map(([icon, label, path]) => (
                <button key={label} onClick={() => nav(path)} style={{
                  display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px',
                  borderRadius: 10, border: '1px solid #e1ecf8', background: '#fff',
                  cursor: 'pointer', fontSize: 13.5, fontWeight: 500, color: '#0d1f35',
                  textAlign: 'left', transition: 'all 0.15s',
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#f0f7ff'; e.currentTarget.style.borderColor = '#c3d8f0' }}
                  onMouseLeave={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.borderColor = '#e1ecf8' }}
                >
                  <span style={{ fontSize: 18 }}>{icon}</span> {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent badges */}
      {badges.length > 0 && (
        <div className="card" style={{ padding: '24px', marginTop: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h3 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 16, fontWeight: 700 }}>Recent Badges</h3>
            <button className="btn btn-ghost btn-sm" onClick={() => nav('/dashboard/badges')}>View all →</button>
          </div>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            {badges.slice(0, 3).map(b => (
              <div key={b.id} style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px',
                background: '#f0f7ff', borderRadius: 12, border: '1px solid #c3d8f0',
              }}>
                <span style={{ fontSize: 28 }}>🏅</span>
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 700, color: '#0d1f35', marginBottom: 3 }}>{b.title}</div>
                  <SkillTag skill={b.skill} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default Dashboard
