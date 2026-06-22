import axios from 'axios'
import config from '@/config'
import toast from 'react-hot-toast'

const axiosInstance = axios.create({
  baseURL: config.api.baseUrl,
  timeout: config.api.timeout,
  headers: { 'Content-Type': 'application/json' },
})

// ── Request interceptor ──────────────────────────────────────────────────────
axiosInstance.interceptors.request.use(
  (cfg) => {
    const token = localStorage.getItem(config.auth.tokenKey)
    if (token) cfg.headers.Authorization = `Bearer ${token}`
    return cfg
  },
  (error) => Promise.reject(error)
)

// ── Response interceptor ─────────────────────────────────────────────────────
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const status  = error?.response?.status
    const message = error?.response?.data?.message

    if (status === 401) {
      localStorage.removeItem(config.auth.tokenKey)
      localStorage.removeItem(config.auth.userKey)
      window.location.href = '/login'
      return Promise.reject(error)
    }

    if (status === 403) {
      toast.error('You do not have permission to do that.')
    }

    if (status === 404) {
      toast.error('Resource not found.')
    }

    if (status === 422) {
      // Validation errors — let the component handle them
    }

    if (status >= 500) {
      toast.error('Server error. Please try again shortly.')
    }

    return Promise.reject(error)
  }
)

export default axiosInstance
