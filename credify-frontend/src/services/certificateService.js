import api from './api'

const certificateService = {
  getMyCertificates: () => api.get('/certificates/my'),
  getById: (id) => api.get(`/certificates/${id}`),
  initiatePurchase: (badgeId) => api.post(`/certificates/purchase/${badgeId}`),
  verify: (certId) => api.get(`/certificates/verify/${certId}`),
  download: (id) => api.get(`/certificates/${id}/download`, { responseType: 'blob' }),
  approve: (id) => api.post(`/certificates/${id}/approve`),
}

export default certificateService
