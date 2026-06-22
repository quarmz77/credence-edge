import clsx from 'clsx'

const Select = ({
  label,
  name,
  value,
  onChange,
  options = [],
  error,
  required = false,
  disabled = false,
  placeholder = 'Select an option',
  className = '',
  ...rest
}) => (
  <div className="form-group">
    {label && (
      <label className="form-label" htmlFor={name}>
        {label}{required && <span style={{ color: '#ef4444', marginLeft: 3 }}>*</span>}
      </label>
    )}
    <select
      id={name}
      name={name}
      value={value}
      onChange={onChange}
      disabled={disabled}
      className={clsx('form-input', error && 'error', className)}
      {...rest}
    >
      <option value="">{placeholder}</option>
      {options.map(opt =>
        typeof opt === 'string'
          ? <option key={opt} value={opt}>{opt}</option>
          : <option key={opt.value} value={opt.value}>{opt.label}</option>
      )}
    </select>
    {error && <p className="form-error">{error}</p>}
  </div>
)

export default Select
