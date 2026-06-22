/**
 * Optional: React Query client configuration.
 * Install with: npm install @tanstack/react-query
 * Then wrap <App /> with <QueryClientProvider client={queryClient}>
 */

// import { QueryClient } from '@tanstack/react-query'

// export const queryClient = new QueryClient({
//   defaultOptions: {
//     queries: {
//       staleTime: 1000 * 60 * 2,       // 2 minutes
//       cacheTime: 1000 * 60 * 10,      // 10 minutes
//       retry: 1,
//       refetchOnWindowFocus: false,
//     },
//     mutations: {
//       retry: 0,
//     },
//   },
// })

/**
 * Current state: Credify uses Zustand stores + direct service calls.
 * Swap to React Query when the backend is live for automatic caching,
 * background refetching, and pagination support.
 */

export {}
