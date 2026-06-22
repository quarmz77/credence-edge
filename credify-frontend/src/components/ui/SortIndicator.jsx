import { ArrowUp, ArrowDown, ArrowUpDown } from 'lucide-react'

/**
 * Sort direction indicator for table headers.
 *
 * Usage:
 *   const { getSortIndicator, toggleSort } = useSort(items, 'name')
 *   <SortIndicator direction={getSortIndicator('name')} onClick={() => toggleSort('name')} label="Name" />
 */
const SortIndicator = ({ label, direction = null, onClick }) => (
  <button
    onClick={onClick}
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      fontSize: 11,
      fontWeight: 700,
      color: direction ? '#1565c0' : '#7a9ec0',
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
      padding: 0,
      transition: 'color 0.15s',
    }}
    onMouseEnter={e => e.currentTarget.style.color = '#1565c0'}
    onMouseLeave={e => e.currentTarget.style.color = direction ? '#1565c0' : '#7a9ec0'}
  >
    {label}
    {direction === 'asc'  && <ArrowUp   size={12} />}
    {direction === 'desc' && <ArrowDown  size={12} />}
    {direction === null   && <ArrowUpDown size={12} style={{ opacity: 0.4 }} />}
  </button>
)

export default SortIndicator
