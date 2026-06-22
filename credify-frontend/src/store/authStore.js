import { create } from 'zustand'

export const useAuthStore = create((set) => ({
  user: null,
  token: null,
  loading: false,
  setUser: (user) => set({ user }),
  setToken: (token) => set({ token }),
  setLoading: (loading) => set({ loading }),
  clearAuth: () => set({ user: null, token: null }),
}))
