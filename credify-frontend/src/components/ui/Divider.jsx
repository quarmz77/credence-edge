/**
 * Divider component with optional label.
 *
 * Usage:
 *   <Divider />
 *   <Divider label="or" />
 *   <Divider label="Profile Details" align="left" />
 */
const Divider = ({
  label,
  align = 'center',
  spacing = 20,
  color = '#e1ecf8',
  labelColor = '#7a9ec0',
}) => {
  if (!label) {
    return (
      <div style={{
        borderTop: `1px solid ${color}`,
        margin: `${spacing}px 0`,
      }} />
    )
  }

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      margin: `${spacing}px 0`,
    }}>
      {align !== 'left' && (
        <div style={{ flex: 1, borderTop: `1px solid ${color}` }} />
      )}
      <span style={{
        fontSize: 12,
        fontWeight: 600,
        color: labelColor,
        whiteSpace: 'nowrap',
        fontFamily: "'Plus Jakarta Sans', sans-serif",
      }}>
        {label}
      </span>
      {align !== 'right' && (
        <div style={{ flex: 1, borderTop: `1px solid ${color}` }} />
      )}
    </div>
  )
}

export default Divider
