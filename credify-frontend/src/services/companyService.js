import api from './api'

const companyService = {
  getProfile: () => api.get('/company/profile'),
  updateProfile: (data) => api.put('/company/profile', data),
  getProjects: () => api.get('/company/projects'),
  addProject: (data) => api.post('/company/projects', data),
  updateProject: (id, data) => api.put(`/company/projects/${id}`, data),
  deleteProject: (id) => api.delete(`/company/projects/${id}`),
  getAll: () => api.get('/companies'),
  approve: (id) => api.post(`/companies/${id}/approve`),
  reject: (id) => api.post(`/companies/${id}/reject`),
}

export default companyService
