import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/stores/authStore'

export function RequireAdmin({ children }) {
  const navigate = useNavigate()
  const fetchMe = useAuthStore((s) => s.fetchMe)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      if (!useAuthStore.getState().accessToken) {
        navigate('/admin/login', { replace: true })
        return
      }
      if (!useAuthStore.getState().user) {
        await fetchMe()
      }
      if (cancelled) return
      const u = useAuthStore.getState().user
      if (!u?.is_admin && !u?.is_superuser) {
        navigate('/', { replace: true })
        return
      }
      setReady(true)
    })()
    return () => {
      cancelled = true
    }
  }, [navigate, fetchMe])

  if (!ready) {
    return <div className="page-shell text-center py-20 text-ink-500">Chargement…</div>
  }
  return children
}
