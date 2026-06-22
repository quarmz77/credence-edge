/**
 * Avatar component — shows image or initials fallback.
 *
 * Usage:
 *   <Avatar name="Annastasia Amarachi" size={44} />
 *   <Avatar src={user.avatar} name={user.name} size={36} />
 *   <AvatarGroup users={[user1, user2, user3]} max={4} />
 */

const GRAD = 'linear-gradient(135deg,#0f3460,#0d7a52)'

const getInitials = (name = '') => {
  const parts = name.trim().split(' ')
  if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
  return name.slice(0, 2).toUpperCase()
}

const Avatar = ({
  src,
  name = '',
  size = 40,
  borderRadius = '50%',
  border,
  style: extraStyle = {},
  onClick,
}) => (
  <div
    onClick={onClick}
    style={{
      width: size,
      height: size,
      borderRadius,
      background: src ? 'transparent' : GRAD,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Clash Display', sans-serif",
      fontWeight: 800,
      fontSize: size * 0.36,
      color: '#fff',
      overflow: 'hidden',
      flexShrink: 0,
      border: border || (src ? '2px solid #e1ecf8' : 'none'),
      cursor: onClick ? 'pointer' : 'default',
      boxShadow: '0 2px 8px rgba(15,52,96,0.12)',
      transition: 'transform 0.15s',
      ...extraStyle,
    }}
    onMouseEnter={e => { if (onClick) e.currentTarget.style.transform = 'scale(1.05)' }}
    onMouseLeave={e => { if (onClick) e.currentTarget.style.transform = 'scale(1)' }}
  >
    {src
      ? <img src={src} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      : <span>{getInitials(name)}</span>}
  </div>
)

export const AvatarGroup = ({ users = [], max = 4, size = 36 }) => {
  const visible  = users.slice(0, max)
  const overflow = users.length - max

  return (
    <div style={{ display: 'flex', alignItems: 'center' }}>
      {visible.map((u, i) => (
        <div key={u.id || i} style={{ marginLeft: i === 0 ? 0 : -(size * 0.3), zIndex: visible.length - i }}>
          <Avatar
            src={u.avatar}
            name={u.name}
            size={size}
            border="2px solid #fff"
          />
        </div>
      ))}
      {overflow > 0 && (
        <div style={{
          marginLeft: -(size * 0.3),
          width: size, height: size,
          borderRadius: '50%',
          background: '#e1ecf8',
          border: '2px solid #fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: size * 0.3,
          fontWeight: 800,
          color: '#4a6080',
          zIndex: 0,
        }}>
          +{overflow}
        </div>
      )}
    </div>
  )
}

export default Avatar
