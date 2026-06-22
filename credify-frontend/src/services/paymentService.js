import api from './api'

const paymentService = {
  initializePaystack: (data) => api.post('/payments/paystack/initialize', data),
  verifyPaystack: (reference) => api.get(`/payments/paystack/verify/${reference}`),
  initializeFlutterwave: (data) => api.post('/payments/flutterwave/initialize', data),
  verifyFlutterwave: (txRef) => api.get(`/payments/flutterwave/verify/${txRef}`),
  getHistory: () => api.get('/payments/history'),
}

export default paymentService
