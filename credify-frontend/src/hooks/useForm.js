import { useState, useCallback } from 'react'
import { validators as defaultValidators } from '@/utils/validators'

/**
 * Lightweight form hook — alternative to react-hook-form for simple forms.
 * @param {Object} initialValues
 * @param {Object} [rules]  - { fieldName: (value) => true | 'error message' }
 */
const useForm = (initialValues = {}, rules = {}) => {
  const [values, setValues]   = useState(initialValues)
  const [errors, setErrors]   = useState({})
  const [touched, setTouched] = useState({})
  const [loading, setLoading] = useState(false)

  /** Update a single field */
  const set = useCallback((key) => (e) => {
    const value = e?.target ? e.target.value : e
    setValues(prev => ({ ...prev, [key]: value }))
    // Clear error on change
    if (errors[key]) setErrors(prev => ({ ...prev, [key]: '' }))
  }, [errors])

  /** Validate all fields with rules */
  const validate = useCallback(() => {
    const newErrors = {}
    Object.entries(rules).forEach(([key, rule]) => {
      const result = rule(values[key], values)
      if (result !== true) newErrors[key] = result
    })
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }, [values, rules])

  /** Mark field as touched on blur */
  const onBlur = useCallback((key) => () => {
    setTouched(prev => ({ ...prev, [key]: true }))
    if (rules[key]) {
      const result = rules[key](values[key], values)
      if (result !== true) setErrors(prev => ({ ...prev, [key]: result }))
      else setErrors(prev => ({ ...prev, [key]: '' }))
    }
  }, [values, rules])

  /** Reset form to initial or new values */
  const reset = useCallback((newValues = initialValues) => {
    setValues(newValues)
    setErrors({})
    setTouched({})
  }, [initialValues])

  /** Manually set errors (e.g. from API) */
  const setApiErrors = useCallback((apiErrors = {}) => {
    setErrors(prev => ({ ...prev, ...apiErrors }))
  }, [])

  /** Wrap async submit handler */
  const handleSubmit = useCallback((onSubmit) => async (e) => {
    e?.preventDefault?.()
    if (!validate()) return
    setLoading(true)
    try {
      await onSubmit(values)
    } finally {
      setLoading(false)
    }
  }, [validate, values])

  return {
    values, errors, touched, loading,
    set, onBlur, validate, reset, setApiErrors, handleSubmit,
    setValues, setErrors, setLoading,
    /** Shorthand: { value, onChange, onBlur, error } props for an input */
    field: (key) => ({
      value: values[key] ?? '',
      onChange: set(key),
      onBlur: onBlur(key),
      error: touched[key] ? errors[key] : '',
    }),
  }
}

export default useForm
