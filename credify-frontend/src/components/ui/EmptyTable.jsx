/**
 * Empty state specifically for tables / data grids.
 *
 * Usage:
 *   {rows.length === 0 && <EmptyTable message="No projects found." icon="📌" />}
 */
const EmptyTable = ({
  icon = '📭',
  message = 'No data available.',
  subMessage,
  action,
  colSpan,
}) => (
  <div style={{
    padding: '56px 24px',
    textAlign: 'center',
    background: '#fafcff',
  }}>
    <div style={{ fontSize: 40, marginBottom: 12 }}>{icon}</div>
    <p style={{
      fontSize: 15,
      fontWeight: 600,
      color: '#0d1f35',
      marginBottom: subMessage ? 6 : 20,
      fontFamily: "'Clash Display', sans-serif",
    }}>{message}</p>
    {subMessage && (
      <p style={{
        fontSize: 13.5,
        color: '#7a9ec0',
        marginBottom: 20,
        maxWidth: 360,
        margin: '0 auto 20px',
        lineHeight: 1.6,
      }}>{subMessage}</p>
    )}
    {action && <div style={{ marginTop: 16 }}>{action}</div>}
  </div>
)

export default EmptyTable
