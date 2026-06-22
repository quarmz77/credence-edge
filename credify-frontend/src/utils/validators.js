export const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export const isValidPhone = (phone) => {
  return /^0[0-9]{9}$/.test(phone.replace(/\s/g, ''))
}

export const isValidPassword = (password) => {
  return password.length >= 8
}

export const isValidURL = (url) => {
  try { new URL(url); return true } catch { return false }
}

export const validators = {
  required: (val) => (val && val.toString().trim() !== '') || 'This field is required',
  email: (val) => isValidEmail(val) || 'Enter a valid email address',
  phone: (val) => isValidPhone(val) || 'Enter a valid Ghanaian phone number (e.g. 0244123456)',
  password: (val) => isValidPassword(val) || 'Password must be at least 8 characters',
  url: (val) => !val || isValidURL(val) || 'Enter a valid URL',
  minLength: (min) => (val) => (val && val.length >= min) || `Must be at least ${min} characters`,
  maxLength: (max) => (val) => (!val || val.length <= max) || `Must be ${max} characters or fewer`,
}
