import { useNavigate } from 'react-router-dom'
import useAuth from '@/hooks/useAuth'
import Button from './Button'

const ProtectedSection = ({ children, fallback }) => {
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()

  if (isAuthenticated) return children

  return fallback || (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', padding: '60px 20px', textAlign: 'center',
      background: 'linear-gradient(135deg,rgba(15,52,96,0.04),rgba(13,122,82,0.04))',
      borderRadius: 16, border: '1.5px dashed #c3d8f0',
    }}>
      <div style={{ fontSize: 44, marginBottom: 14 }}>🔒</div>
      <h3 style={{ fontFamily: "'Clash Display',sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 8 }}>
        Sign up to access this
      </h3>
      <p style={{ fontSize: 14, color: '#4a6080', marginBottom: 24, maxWidth: 340 }}>
        Create a free Credify account to browse projects, enrol in courses, and start building your verified skills portfolio.
      </p>
      <div style={{ display: 'flex', gap: 10 }}>
        <Button onClick={() => navigate('/register')}>Create Free Account</Button>
        <Button variant="outline" onClick={() => navigate('/login')}>Log In</Button>
      </div>
    </div>
  )
}

export default ProtectedSection
