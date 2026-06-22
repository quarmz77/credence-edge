import SearchBar from './SearchBar'

/**
 * Reusable filter bar combining search + pill filters.
 *
 * Usage:
 *   <FilterBar
 *     filters={['All', 'Open', 'Closed']}
 *     active={filter}
 *     onChange={setFilter}
 *     onSearch={setQuery}
 *     searchPlaceholder="Search projects…"
 *     counts={{ All: 12, Open: 8, Closed: 4 }}
 *   />
 */
const FilterBar = ({
  filters = [],
  active = 'All',
  onChange,
  onSearch,
  searchPlaceholder = 'Search…',
  counts = {},
  showSearch = true,
  style: extraStyle = {},
}) => (
  <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    flexWrap: 'wrap',
    marginBottom: 24,
    ...extraStyle,
  }}>
    {showSearch && onSearch && (
      <div style={{ flex: 1, minWidth: 200 }}>
        <SearchBar
          onSearch={onSearch}
          placeholder={searchPlaceholder}
        />
      </div>
    )}

    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {filters.map(f => {
        const isActive = f === active
        const count = counts[f]
        return (
          <button
            key={f}
            onClick={() => onChange?.(f)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '8px 16px',
              borderRadius: 20,
              border: isActive ? 'none' : '1.5px solid #c3d8f0',
              background: isActive
                ? 'linear-gradient(135deg,#1565c0,#0d7a52)'
                : '#fff',
              color: isActive ? '#fff' : '#4a6080',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 13,
              fontWeight: isActive ? 700 : 500,
              cursor: 'pointer',
              transition: 'all 0.15s',
              boxShadow: isActive ? '0 4px 12px rgba(21,101,192,0.25)' : 'none',
            }}
            onMouseEnter={e => {
              if (!isActive) e.currentTarget.style.borderColor = '#1565c0'
            }}
            onMouseLeave={e => {
              if (!isActive) e.currentTarget.style.borderColor = '#c3d8f0'
            }}
          >
            {f}
            {count !== undefined && (
              <span style={{
                fontSize: 11,
                fontWeight: 800,
                background: isActive ? 'rgba(255,255,255,0.25)' : '#f0f7ff',
                color: isActive ? '#fff' : '#7a9ec0',
                padding: '1px 7px',
                borderRadius: 10,
              }}>{count}</span>
            )}
          </button>
        )
      })}
    </div>
  </div>
)

export default FilterBar
