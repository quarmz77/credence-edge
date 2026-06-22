import SortIndicator from './SortIndicator'

/**
 * Reusable table header row with optional sort support.
 *
 * Usage:
 *   const { getSortIndicator, toggleSort } = useSort(items)
 *   <TableHeader
 *     columns={[
 *       { key: 'name',   label: 'Name',   sortable: true, width: '1fr' },
 *       { key: 'status', label: 'Status', sortable: false, width: '100px' },
 *     ]}
 *     getSortIndicator={getSortIndicator}
 *     onSort={toggleSort}
 *   />
 */
const TableHeader = ({ columns = [], getSortIndicator, onSort }) => (
  <div style={{
    display: 'grid',
    gridTemplateColumns: columns.map(c => c.width || '1fr').join(' '),
    gap: 12,
    padding: '14px 24px',
    borderBottom: '1px solid #e1ecf8',
    background: '#fafcff',
  }}>
    {columns.map(col => (
      <div key={col.key}>
        {col.sortable && getSortIndicator && onSort ? (
          <SortIndicator
            label={col.label}
            direction={getSortIndicator(col.key)}
            onClick={() => onSort(col.key)}
          />
        ) : (
          <span style={{
            fontSize: 11,
            fontWeight: 700,
            color: '#7a9ec0',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            fontFamily: "'Plus Jakarta Sans', sans-serif",
          }}>
            {col.label}
          </span>
        )}
      </div>
    ))}
  </div>
)

export default TableHeader
