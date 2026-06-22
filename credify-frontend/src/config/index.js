/**
 * Centralised configuration pulled from environment variables.
 * Import this instead of using import.meta.env directly in components.
 */

const config = {
  app: {
    name: import.meta.env.VITE_APP_NAME || 'Credify',
    version: '1.0.0',
    env: import.meta.env.MODE || 'development',
    isDev: import.meta.env.DEV,
    isProd: import.meta.env.PROD,
  },

  api: {
    baseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api',
    timeout: 15000, // ms
  },

  payment: {
    certificatePrice: Number(import.meta.env.VITE_CERTIFICATE_PRICE) || 20,
    currency: 'GHS',
    paystackKey: import.meta.env.VITE_PAYSTACK_PUBLIC_KEY || '',
    flutterwaveKey: import.meta.env.VITE_FLUTTERWAVE_PUBLIC_KEY || '',
  },

  auth: {
    tokenKey: 'credify_token',
    userKey: 'credify_user',
    tokenExpiry: 7 * 24 * 60 * 60 * 1000, // 7 days in ms
  },

  leaderboard: {
    topN: 10,
    scoreWeights: { green: 3, yellow: 2, red: 1 },
  },

  upload: {
    maxFileSizeMB: 10,
    acceptedTypes: ['.pdf', '.doc', '.docx', '.zip', '.png', '.jpg', '.jpeg'],
  },

  pagination: {
    defaultPerPage: 12,
  },

  google: {
    clientId: import.meta.env.VITE_GOOGLE_CLIENT_ID || '',
  },

  support: {
    email: 'hello@credify.com.gh',
    whatsapp: '+233XXXXXXXXX',
  },
}

export default config
