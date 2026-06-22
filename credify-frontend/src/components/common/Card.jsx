import clsx from 'clsx'

const Card = ({ children, className = '', hover = false, padding = '24px', style = {}, onClick }) => (
  <div
    className={clsx('card', hover && 'card-hover', className)}
    style={{ padding, ...style }}
    onClick={onClick}
  >
    {children}
  </div>
)

export const CardHeader = ({ title, subtitle, action }) => (
  <div style={{
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    marginBottom: 20,
  }}>
    <div>
      <h3 style={{ fontFamily: "'Clash Display', sans-serif", fontSize: 17, fontWeight: 700, color: '#0d1f35', marginBottom: 2 }}>{title}</h3>
      {subtitle && <p style={{ fontSize: 13, color: '#4a6080' }}>{subtitle}</p>}
    </div>
    {action && <div>{action}</div>}
  </div>
)

export default Card
