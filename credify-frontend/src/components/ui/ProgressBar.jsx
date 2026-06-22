/**
 * Reusable progress bar component.
 *
 * Usage:
 *   <ProgressBar value={75} />
 *   <ProgressBar value={100} color="green" showLabel />
 *   <ProgressBar value={30} size="lg" animated />
 */
const ProgressBar = ({
  value = 0,
  max = 100,
  color = 'gradient',
  size = 'md',
  showLabel = false,
  animated = false,
  label,
}) => {
  const pct = Math.min(100, Math.max(0, Math.round((value / max) * 100)))

  const heights = { sm: 4, md: 7, lg: 10 }
  const height = heights[size] || heights.md

  const backgrounds = {
    gradient: 'linear-gradient(90deg,#0f3460,#0d7a52)',
    green:    '#0d7a52',
    blue:     '#1565c0',
    yellow:   '#b45309',
    red:      '#dc2626',
    teal:     '#0891b2',
  }
  const bg = backgrounds[color] || backgrounds.gradient

  return (
    <div>
      {(showLabel || label) && (
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          marginBottom: 6,
        }}>
          {label && (
            <span style={{ fontSize: 12.5, color: '#4a6080', fontWeight: 500 }}>{label}</span>
          )}
          {showLabel && (
            <span style={{ fontSize: 12.5, fontWeight: 700, color: '#1565c0' }}>{pct}%</span>
          )}
        </div>
      )}
      <div style={{
        height,
        background: '#e1ecf8',
        borderRadius: height,
        overflow: 'hidden',
      }}>
        <div style={{
          height: '100%',
          width: `${pct}%`,
          background: bg,
          borderRadius: height,
          transition: animated ? 'width 0.6s cubic-bezier(0.4,0,0.2,1)' : 'none',
        }} />
      </div>
    </div>
  )
}

export default ProgressBar
