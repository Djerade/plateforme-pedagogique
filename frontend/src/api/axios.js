import axios from 'axios'

const rawBase = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

const api = axios.create({
  baseURL: rawBase,
  headers: { 'Content-Type': 'application/json' },
})

function requestPath(config) {
  return `${config.baseURL || ''}${config.url || ''}`
}

function shouldSkipTokenRefresh(config) {
  const path = requestPath(config)
  return path.includes('/api/auth/login') || path.includes('/api/auth/refresh')
}

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config
    if (
      error.response?.status === 401 &&
      !original._retry &&
      !shouldSkipTokenRefresh(original)
    ) {
      original._retry = true
      try {
        const refresh = localStorage.getItem('refresh_token')
        const { data } = await axios.post(`${rawBase}/api/auth/refresh/`, { refresh }, {
          headers: { 'Content-Type': 'application/json' },
        })
        localStorage.setItem('access_token', data.access)
        original.headers.Authorization = `Bearer ${data.access}`
        return api(original)
      } catch {
        localStorage.removeItem('access_token')
        localStorage.removeItem('refresh_token')
        window.location.href = '/admin/login'
      }
    }
    return Promise.reject(error)
  }
)

export default api
