import clsx from 'clsx'

const Input = ({
  label,
  name,
  type = 'text',
  placeholder = '',
  value,
  onChange,
  error,
  required = false,
  disabled = false,
  className = '',
  hint,
  ...rest
}) => (
  <div className="form-group">
    {label && (
      <label className="form-label" htmlFor={name}>
        {label}{required && <span style={{ color: '#ef4444', marginLeft: 3 }}>*</span>}
      </label>
    )}
    <input
      id={name}
      name={name}
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      disabled={disabled}
      className={clsx('form-input', error && 'error', className)}
      {...rest}
    />
    {hint && !error && <p style={{ fontSize: 12, color: '#7a9ec0', marginTop: 3 }}>{hint}</p>}
    {error && <p className="form-error">{error}</p>}
  </div>
)

export default Input
