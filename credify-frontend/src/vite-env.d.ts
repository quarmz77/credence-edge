/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string
  readonly VITE_PAYSTACK_PUBLIC_KEY: string
  readonly VITE_FLUTTERWAVE_PUBLIC_KEY: string
  readonly VITE_APP_NAME: string
  readonly VITE_CERTIFICATE_PRICE: string
  readonly VITE_GOOGLE_CLIENT_ID: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
