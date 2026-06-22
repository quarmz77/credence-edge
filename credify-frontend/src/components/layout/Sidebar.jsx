import { NavLink, useNavigate } from 'react-router-dom'
import useAuth from '@/hooks/useAuth'
import toast from 'react-hot-toast'
import {
  LayoutDashboard, FolderOpen, Upload, BookOpen,
  Award, FileText, BarChart2, User, LogOut,
  Plus, Settings, Users, CheckSquare, Building,
} from 'lucide-react'

const STUDENT_LINKS = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/dashboard/projects', label: 'My Projects', icon: FolderOpen },
  { to: '/dashboard/submissions', label: 'Submissions', icon: Upload },
  { to: '/dashboard/courses', label: 'My Courses', icon: BookOpen },
  { to: '/dashboard/badges', label: 'My Badges', icon: Award },
  { to: '/dashboard/certificates', label: 'Certificates', icon: FileText },
  { to: '/dashboard/leaderboard', label: 'Leaderboard', icon: BarChart2 },
  { to: '/dashboard/profile', label: 'Profile', icon: User },
]

const COMPANY_LINKS = [
  { to: '/company', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/company/projects', label: 'My Projects', icon: FolderOpen },
  { to: '/company/projects/add', label: 'Add Project', icon: Plus },
  { to: '/company/profile', label: 'Company Profile', icon: Building },
]

const ADMIN_LINKS = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/projects', label: 'Manage Projects', icon: FolderOpen },
  { to: '/admin/users', label: 'Manage Users', icon: Users },
  { to: '/admin/submissions', label: 'Review Submissions', icon: CheckSquare },
  { to: '/admin/ratings', label: 'Ratings Manager', icon: Award },
  { to: '/admin/certificates', label: 'Certificates', icon: FileText },
  { to: '/admin/companies', label: 'Approve Companies', icon: Building },
]

const Sidebar = ({ role = 'student' }) => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const links = role === 'admin' ? ADMIN_LINKS : role === 'company' ? COMPANY_LINKS : STUDENT_LINKS

  const handleLogout = () => {
    logout()
    toast.success('Signed out')
    navigate('/')
  }

  return (
    <aside className="dashboard-sidebar">
      {/* Logo */}
      <div style={{
        padding: '18px 20px 14px',
        borderBottom: '1px solid #e1ecf8',
        display: 'flex', alignItems: 'center', gap: 9,
      }}>
        <div style={{
          width: 30, height: 30,
          background: 'linear-gradient(135deg,#0f3460,#0d7a52)',
          borderRadius: 8, display: 'flex', alignItems: 'center',
          justifyContent: 'center', color: '#fff',
          fontFamily: "'Clash Display',sans-serif", fontWeight: 800, fontSize: 15,
        }}>C</div>
        <span style={{ fontFamily: "'Clash Display',sans-serif", fontWeight: 700, fontSize: 17, color: '#0d1f35' }}>Credify</span>
      </div>

      {/* User */}
      <div className="dashboard-sidebar-user">
        <div className="dashboard-sidebar-avatar">
          {user?.avatar
            ? <img src={user.avatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            : (user?.name?.charAt(0) || 'U')}
        </div>
        <div className="dashboard-sidebar-name">{user?.name || 'User'}</div>
        <div className="dashboard-sidebar-sub">
          {role === 'admin' ? 'Administrator' : role === 'company' ? user?.companyName || 'Company' : user?.university || 'Student'}
        </div>
        <span className="pill pill-blue" style={{ fontSize: 10, padding: '2px 8px', textTransform: 'capitalize' }}>
          {role}
        </span>
      </div>

      {/* Nav */}
      <nav className="sidebar-nav">
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end} className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}>
            <Icon size={15} />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div style={{ padding: '12px 10px', borderTop: '1px solid #e1ecf8' }}>
        <button className="sidebar-link" style={{ color: '#991b1b' }} onClick={handleLogout}>
          <LogOut size={15} />
          Sign Out
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
