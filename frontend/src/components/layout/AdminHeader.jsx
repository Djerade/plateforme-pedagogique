import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/stores/authStore'

export function AdminHeader() {
  const auth = useAuthStore()
  const navigate = useNavigate()

  async function onLogout() {
    await auth.logout()
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-50 bg-ink-900 text-white shadow-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <Link to="/admin" className="flex items-center gap-2 font-display font-semibold text-lg tracking-tight shrink-0 hover:text-primary-300 transition-colors">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-600/90 text-white text-sm font-bold">PP</span>
            <span className="hidden sm:inline">Administration</span>
          </Link>
          <Link
            to="/"
            className="hidden md:inline-flex text-xs text-ink-300 hover:text-white items-center gap-1.5 px-2 py-1 rounded-lg hover:bg-white/10 transition-colors"
          >
            <svg className="w-3.5 h-3.5 opacity-80" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Site public
          </Link>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {auth.user?.username && (
            <span className="hidden sm:block text-sm text-ink-300 truncate max-w-[10rem]">{auth.user.username}</span>
          )}
          <button type="button" className="text-xs sm:text-sm font-medium text-ink-200 hover:text-white px-2 py-1.5 rounded-lg hover:bg-white/10 transition-colors" onClick={onLogout}>
            Déconnexion
          </button>
        </div>
      </div>
    </header>
  )
}
