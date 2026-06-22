/**
 * Reusable stat card for dashboards.
 *
 * Usage:
 *   <StatCard label="Total Badges" value={12} icon="🏅" gradient="blue" />
 */

const GRADIENTS = {
  blue:   'linear-gradient(135deg,#1565c0,#42a5f5)',
  green:  'linear-gradient(135deg,#0d7a52,#1dbf86)',
  purple: 'linear-gradient(135deg,#7c3aed,#a78bfa)',
  amber:  'linear-gradient(135deg,#b45309,#f59e0b)',
  teal:   'linear-gradient(135deg,#0891b2,#38bdf8)',
  pink:   'linear-gradient(135deg,#be185d,#f472b6)',
  main:   'linear-gradient(135deg,#0f3460,#0d7a52)',
}

const StatCard = ({
  label,
  value,
  icon,
  gradient = 'blue',
  sub,
  onClick,
}) => (
  <div
    style={{
      background: GRADIENTS[gradient] || GRADIENTS.blue,
      borderRadius: 14,
      padding: '22px',
      color: '#fff',
      cursor: onClick ? 'pointer' : 'default',
      transition: 'transform 0.15s, box-shadow 0.15s',
    }}
    onClick={onClick}
    onMouseEnter={e => {
      if (onClick) {
        e.currentTarget.style.transform = 'translateY(-2px)'
        e.currentTarget.style.boxShadow = '0 10px 28px rgba(0,0,0,0.18)'
      }
    }}
    onMouseLeave={e => {
      e.currentTarget.style.transform = 'none'
      e.currentTarget.style.boxShadow = 'none'
    }}
  >
    {icon && (
      <div style={{ fontSize: 22, marginBottom: 10 }}>{icon}</div>
    )}
    <div style={{
      fontFamily: "'Clash Display', sans-serif",
      fontSize: 30,
      fontWeight: 800,
      lineHeight: 1,
      marginBottom: 4,
    }}>
      {value}
    </div>
    <div style={{ fontSize: 12.5, opacity: 0.85, fontWeight: 500 }}>{label}</div>
    {sub && (
      <div style={{ fontSize: 11.5, opacity: 0.6, marginTop: 4 }}>{sub}</div>
    )}
  </div>
)

export default StatCard
