import config from '@/config'
import { notify } from '@/lib/toast'

/**
 * Validate a file before upload.
 * @param {File} file
 * @returns {{ valid: boolean, error?: string }}
 */
export const validateFile = (file) => {
  if (!file) return { valid: false, error: 'No file selected.' }

  // Size check
  const maxBytes = config.upload.maxFileSizeMB * 1024 * 1024
  if (file.size > maxBytes) {
    return { valid: false, error: `File too large. Max size is ${config.upload.maxFileSizeMB}MB.` }
  }

  // Type check
  const ext = '.' + file.name.split('.').pop().toLowerCase()
  if (!config.upload.acceptedTypes.includes(ext)) {
    return {
      valid: false,
      error: `File type "${ext}" not supported. Accepted: ${config.upload.acceptedTypes.join(', ')}`,
    }
  }

  return { valid: true }
}

/**
 * Validate and show toast on error.
 * @param {File} file
 * @returns {boolean}
 */
export const validateFileWithToast = (file) => {
  const result = validateFile(file)
  if (!result.valid) notify.error(result.error)
  return result.valid
}

/**
 * Convert a File to base64 string.
 * @param {File} file
 * @returns {Promise<string>}
 */
export const fileToBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload  = () => resolve(reader.result)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })

/**
 * Format bytes to human-readable string.
 * @param {number} bytes
 */
export const formatFileSize = (bytes) => {
  if (bytes < 1024)       return `${bytes} B`
  if (bytes < 1048576)    return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / 1048576).toFixed(1)} MB`
}

/**
 * Build a FormData object from key-value pairs plus an optional file.
 * @param {Object} fields
 * @param {File}   [file]
 * @param {string} [fileKey]
 */
export const buildFormData = (fields = {}, file = null, fileKey = 'file') => {
  const fd = new FormData()
  Object.entries(fields).forEach(([k, v]) => {
    if (v !== undefined && v !== null) fd.append(k, v)
  })
  if (file) fd.append(fileKey, file)
  return fd
}
