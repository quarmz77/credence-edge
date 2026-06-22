import api from './api'

const submissionService = {
  submit: (projectId, formData) =>
    api.post(`/submissions/${projectId}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  getMySubmissions: () => api.get('/submissions/my'),
  getById: (id) => api.get(`/submissions/${id}`),
  getForProject: (projectId) => api.get(`/submissions/project/${projectId}`),
  rate: (id, rating, feedback) => api.post(`/submissions/${id}/rate`, { rating, feedback }),
}

export default submissionService
