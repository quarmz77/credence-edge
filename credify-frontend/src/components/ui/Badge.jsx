/**
 * Versatile Badge / Pill component.
 * Wraps the CSS pill classes with a React-friendly API.
 *
 * Usage:
 *   <Badge variant="green">Excellent</Badge>
 *   <Badge variant="blue" dot>Active</Badge>
 *   <Badge variant="yellow" size="lg">Satisfactory</Badge>
 */
const VARIANTS = {
  green:  { bg: '#dcfce7', color: '#166534' },
  yellow: { bg: '#fef9c3', color: '#854d0e' },
  red:    { bg: '#fee2e2', color: '#991b1b' },
  blue:   { bg: '#dbeafe', color: '#1d4ed8' },
  gray:   { bg: '#e1ecf8', color: '#4a6080' },
  purple: { bg: '#ede9fe', color: '#6d28d9' },
  pink:   { bg: '#fce7f3', color: '#be185d' },
  orange: { bg: '#fef3c7', color: '#b45309' },
  teal:   { bg: '#d1fae5', color: '#065f46' },
}

const SIZES = {
  sm: { fontSize: '10px',  padding: '2px 8px'  },
  md: { fontSize: '11.5px', padding: '3px 11px' },
  lg: { fontSize: '13px',  padding: '5px 14px' },
}

const Badge = ({
  children,
  variant = 'blue',
  size = 'md',
  dot = false,
  icon,
  style: extraStyle = {},
}) => {
  const { bg, color } = VARIANTS[variant] || VARIANTS.blue
  const { fontSize, padding } = SIZES[size] || SIZES.md

  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      background: bg,
      color,
      fontSize,
      fontWeight: 700,
      padding,
      borderRadius: 20,
      letterSpacing: '0.2px',
      whiteSpace: 'nowrap',
      ...extraStyle,
    }}>
      {dot && (
        <span style={{
          width: 6, height: 6,
          borderRadius: '50%',
          background: color,
          display: 'inline-block',
          flexShrink: 0,
        }} />
      )}
      {icon && <span style={{ display: 'flex' }}>{icon}</span>}
      {children}
    </span>
  )
}

export default Badge
