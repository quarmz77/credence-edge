export const generateCertificateId = () => {
  const prefix = 'CRED'
  const year = new Date().getFullYear()
  const random = Math.random().toString(36).substring(2, 8).toUpperCase()
  return `${prefix}-${year}-${random}`
}

export const formatCertificateId = (id) => {
  return id ? id.toUpperCase() : '—'
}
