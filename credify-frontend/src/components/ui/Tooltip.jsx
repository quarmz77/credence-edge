import { useState } from 'react'

/**
 * Simple CSS-based tooltip component.
 *
 * Usage:
 *   <Tooltip text="Copy certificate ID">
 *     <button>Copy</button>
 *   </Tooltip>
 */
const Tooltip = ({
  children,
  text,
  position = 'top',   // 'top' | 'bottom' | 'left' | 'right'
  delay = 200,
}) => {
  const [visible, setVisible] = useState(false)
  const [timer, setTimer]     = useState(null)

  const show = () => {
    const t = setTimeout(() => setVisible(true), delay)
    setTimer(t)
  }
  const hide = () => {
    clearTimeout(timer)
    setVisible(false)
  }

  const positions = {
    top:    { bottom: 'calc(100% + 8px)', left: '50%', transform: 'translateX(-50%)' },
    bottom: { top:    'calc(100% + 8px)', left: '50%', transform: 'translateX(-50%)' },
    left:   { right:  'calc(100% + 8px)', top:  '50%', transform: 'translateY(-50%)' },
    right:  { left:   'calc(100% + 8px)', top:  '50%', transform: 'translateY(-50%)' },
  }

  return (
    <div
      style={{ position: 'relative', display: 'inline-flex' }}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {children}
      {visible && text && (
        <div style={{
          position: 'absolute',
          zIndex: 9999,
          ...positions[position],
          background: '#0a1628',
          color: '#fff',
          fontSize: 12,
          fontWeight: 500,
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          padding: '5px 10px',
          borderRadius: 7,
          whiteSpace: 'nowrap',
          pointerEvents: 'none',
          boxShadow: '0 4px 12px rgba(10,22,40,0.2)',
          animation: 'fadeIn 0.15s ease both',
        }}>
          {text}
        </div>
      )}
    </div>
  )
}

export default Tooltip
