import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import useAuth from '@/hooks/useAuth'
import NotificationBell from '@/components/notification/NotificationBell'
import GlobalSearch from '@/components/search/GlobalSearch'
import toast from 'react-hot-toast'
import { Search } from 'lucide-react'

const Logo = ({ size = 28 }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
    <div style={{
      width: size, height: size,
      background: 'linear-gradient(135deg, #0f3460 0%, #0d7a52 100%)',
      borderRadius: size * 0.3,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: "'Clash Display', sans-serif", fontWeight: 800,
      color: '#fff', fontSize: size * 0.52,
    }}>C</div>
    <span style={{
      fontFamily: "'Clash Display', sans-serif", fontWeight: 700,
      fontSize: size * 0.72, color: '#0d1f35', letterSpacing: '-0.5px',
    }}>Credify</span>
  </div>
)

const NAV_LINKS = [
  { to: '/projects', label: 'Projects' },
  { to: '/courses', label: 'Courses' },
  { to: '/leaderboard', label: 'Leaderboard' },
  { to: '/about', label: 'About' },
]

const Navbar = () => {
  const { isAuthenticated, logout, user } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    toast.success('Signed out successfully')
    navigate('/')
  }

  const getDashPath = () => {
  if (user?.role === 'admin')   return '/admin'
  if (user?.role === 'company') return '/company'
  return '/dashboard'
}

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: 'rgba(255,255,255,0.93)',
      backdropFilter: 'blur(14px)',
      borderBottom: '1px solid #e1ecf8',
      padding: '0 40px', height: 64,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    }}>
      <NavLink to="/" style={{ textDecoration: 'none' }}>
        <Logo />
      </NavLink>

      <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        {NAV_LINKS.map(({ to, label }) => (
          <NavLink key={to} to={to} style={({ isActive }) => ({
            padding: '7px 14px', borderRadius: 8,
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 500, fontSize: 14, textDecoration: 'none',
            color: isActive ? '#1565c0' : '#4a6080',
            background: isActive ? '#f0f7ff' : 'transparent',
            transition: 'all 0.15s',
          })}>
            {label}
          </NavLink>
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {isAuthenticated ? (
          <>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate(getDashPath())}>
              Dashboard
            </button>
            <div style={{
              width: 34, height: 34, borderRadius: '50%',
              background: 'linear-gradient(135deg, #0f3460 0%, #0d7a52 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', fontWeight: 800, fontSize: 13,
              cursor: 'pointer', flexShrink: 0,
            }} onClick={() => navigate(getDashPath() + '/profile')}>
              {user?.name?.charAt(0) || 'U'}
            </div>
            <button className="btn btn-outline btn-sm" onClick={handleLogout}>
              Sign Out
            </button>
          </>
        ) : (
          <>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('/login')}>
              Log In
            </button>
            <button className="btn btn-primary btn-sm" onClick={() => navigate('/register')}>
              Sign Up Free
            </button>
          </>
        )}
      </div>
    </nav>
  )
}

export { Logo }
export default Navbar
