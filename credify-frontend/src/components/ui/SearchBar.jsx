import { useState } from 'react'
import { Search, X } from 'lucide-react'
import useDebounce from '@/hooks/useDebounce'

/**
 * Reusable search bar with debounce built-in.
 *
 * Usage:
 *   <SearchBar onSearch={(val) => setQuery(val)} placeholder="Search projects..." />
 */
const SearchBar = ({
  onSearch,
  placeholder = 'Search…',
  debounce = 400,
  defaultValue = '',
  className = '',
}) => {
  const [value, setValue] = useState(defaultValue)
  const debounced = useDebounce(value, debounce)

  // Fire onSearch whenever debounced value changes
  useState(() => { onSearch?.(debounced) }, [debounced])

  const clear = () => {
    setValue('')
    onSearch?.('')
  }

  return (
    <div style={{ position: 'relative', width: '100%' }} className={className}>
      <Search
        size={15}
        style={{
          position: 'absolute', left: 12,
          top: '50%', transform: 'translateY(-50%)',
          color: '#7a9ec0', pointerEvents: 'none',
        }}
      />
      <input
        className="form-input"
        type="search"
        placeholder={placeholder}
        value={value}
        onChange={e => {
          setValue(e.target.value)
          onSearch?.(e.target.value)
        }}
        style={{ paddingLeft: 36, paddingRight: value ? 36 : 14 }}
      />
      {value && (
        <button
          onClick={clear}
          style={{
            position: 'absolute', right: 10,
            top: '50%', transform: 'translateY(-50%)',
            background: '#e1ecf8', border: 'none', borderRadius: '50%',
            width: 20, height: 20, display: 'flex', alignItems: 'center',
            justifyContent: 'center', cursor: 'pointer', color: '#4a6080',
          }}
        >
          <X size={11} />
        </button>
      )}
    </div>
  )
}

export default SearchBar
