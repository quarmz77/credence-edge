import { NavLink } from 'react-router-dom'
import { Logo } from './Navbar'

const Footer = () => (
  <footer style={{
    background: '#0a1628',
    padding: '56px 40px 32px',
    color: 'rgba(255,255,255,0.7)',
  }}>
    <div style={{ maxWidth: 1100, margin: '0 auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 40, marginBottom: 48 }}>
        <div>
          <Logo size={26} />
          <p style={{ fontSize: 14, lineHeight: 1.75, marginTop: 16, color: 'rgba(255,255,255,0.6)', maxWidth: 280 }}>
            A private, project-based learning and verification platform where students gain experience, earn rated badges, and pay for credible proof of their skills.
          </p>
          <p style={{ fontSize: 13, marginTop: 16, color: 'rgba(255,255,255,0.4)' }}>🇬🇭 Made in Ghana</p>
        </div>
        {[
          { title: 'Platform', links: [{ to: '/projects', label: 'Projects' }, { to: '/courses', label: 'Courses' }, { to: '/leaderboard', label: 'Leaderboard' }, { to: '/pricing', label: 'Pricing' }] },
          { title: 'Company', links: [{ to: '/about', label: 'About' }, { to: '/contact', label: 'Contact' }] },
          { title: 'Account', links: [{ to: '/register', label: 'Sign Up' }, { to: '/login', label: 'Log In' }, { to: '/dashboard', label: 'Dashboard' }] },
        ].map(col => (
          <div key={col.title}>
            <h4 style={{ fontFamily: "'Clash Display', sans-serif", fontSize: 13, fontWeight: 700, color: '#fff', marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.8px' }}>{col.title}</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {col.links.map(link => (
                <NavLink key={link.to} to={link.to} style={{ fontSize: 14, color: 'rgba(255,255,255,0.55)', textDecoration: 'none', transition: 'color 0.15s' }}
                  onMouseEnter={e => e.target.style.color = '#4dd9a8'}
                  onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.55)'}>
                  {link.label}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.35)' }}>© 2025 Credify. All rights reserved.</p>
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.35)' }}>Certificate Price: GHS 20 · Mobile Money Accepted</p>
      </div>
    </div>
  </footer>
)

export default Footer
