import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/stores/authStore'

/** Pour /admin/login : redirige si déjà connecté en admin */
export function GuestOnly({ children }) {
  const navigate = useNavigate()
  const fetchMe = useAuthStore((s) => s.fetchMe)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      if (!useAuthStore.getState().accessToken) return
      if (!useAuthStore.getState().user) await fetchMe()
      if (cancelled) return
      const u = useAuthStore.getState().user
      if (u?.is_admin || u?.is_superuser) navigate('/admin', { replace: true })
      else navigate('/', { replace: true })
    })()
    return () => {
      cancelled = true
    }
  }, [navigate, fetchMe])

  return children
}
