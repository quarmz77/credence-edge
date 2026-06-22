import api from './api'

const badgeService = {
  getMyBadges: () => api.get('/badges/my'),
  getById: (id) => api.get(`/badges/${id}`),
  download: (id) => api.get(`/badges/${id}/download`, { responseType: 'blob' }),
  issue: (submissionId) => api.post(`/badges/issue/${submissionId}`),
}

export default badgeService
