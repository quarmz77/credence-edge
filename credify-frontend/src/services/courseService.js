import api from './api'

const courseService = {
  getAll: (params) => api.get('/courses', { params }),
  getById: (id) => api.get(`/courses/${id}`),
  enroll: (id) => api.post(`/courses/${id}/enroll`),
  updateProgress: (id, progress) => api.put(`/courses/${id}/progress`, { progress }),
  complete: (id) => api.post(`/courses/${id}/complete`),
  getMyCourses: () => api.get('/courses/my'),
}

export default courseService
