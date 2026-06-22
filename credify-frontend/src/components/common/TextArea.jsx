import clsx from 'clsx'

const TextArea = ({
  label,
  name,
  placeholder = '',
  value,
  onChange,
  error,
  required = false,
  disabled = false,
  rows = 4,
  className = '',
  ...rest
}) => (
  <div className="form-group">
    {label && (
      <label className="form-label" htmlFor={name}>
        {label}{required && <span style={{ color: '#ef4444', marginLeft: 3 }}>*</span>}
      </label>
    )}
    <textarea
      id={name}
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      disabled={disabled}
      rows={rows}
      className={clsx('form-input', error && 'error', className)}
      style={{ resize: 'vertical', minHeight: 100 }}
      {...rest}
    />
    {error && <p className="form-error">{error}</p>}
  </div>
)

export default TextArea
