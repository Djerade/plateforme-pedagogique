import { create } from 'zustand'
import api from '@/api/axios'

export const useAuthStore = create((set, get) => ({
  user: null,
  accessToken: typeof localStorage !== 'undefined' ? localStorage.getItem('access_token') : null,
  refreshToken: typeof localStorage !== 'undefined' ? localStorage.getItem('refresh_token') : null,

  login: async (username, password) => {
    const { data } = await api.post('/api/auth/login/', { username, password })
    localStorage.setItem('access_token', data.access)
    localStorage.setItem('refresh_token', data.refresh)
    set({ accessToken: data.access, refreshToken: data.refresh })
    await get().fetchMe()
  },

  fetchMe: async () => {
    try {
      const { data } = await api.get('/api/auth/me/')
      set({ user: data })
      return true
    } catch {
      await get().logout()
      return false
    }
  },

  logout: async () => {
    const refresh = get().refreshToken || localStorage.getItem('refresh_token')
    if (refresh) {
      try {
        await api.post('/api/auth/logout/', { refresh })
      } catch {
        /* session locale */
      }
    }
    set({ user: null, accessToken: null, refreshToken: null })
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
  },
}))

const token = typeof localStorage !== 'undefined' ? localStorage.getItem('access_token') : null
if (token) {
  useAuthStore.getState().fetchMe().catch(() => {})
}

export function selectIsAuthenticated(state) {
  return !!state.accessToken
}

export function selectIsAdmin(state) {
  return !!(state.user?.is_admin || state.user?.is_superuser)
}
