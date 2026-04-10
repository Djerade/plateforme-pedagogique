import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuthStore, selectIsAdmin } from '@/stores/authStore'

export function AppHeader() {
  const navigate = useNavigate()
  const location = useLocation()
  const auth = useAuthStore()
  const isAdmin = useAuthStore(selectIsAdmin)
  const [query, setQuery] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)

  const isHome = location.pathname === '/'
  const isRecherche = location.pathname === '/recherche'

  function rechercher(e) {
    e.preventDefault()
    if (query.trim()) {
      navigate({ pathname: '/recherche', search: `?q=${encodeURIComponent(query.trim())}` })
      setQuery('')
      setMobileOpen(false)
    }
  }

  async function onLogout() {
    await auth.logout()
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-ink-200/80 shadow-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col gap-3 py-3 md:py-4 md:flex-row md:items-center md:gap-6">
          <div className="flex items-center justify-between gap-4">
            <Link to="/" className="flex items-center gap-2.5 group shrink-0">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-white shadow-sm group-hover:shadow-md transition-shadow">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </span>
              <span className="flex flex-col">
                <span className="font-display font-semibold text-ink-900 text-base leading-tight group-hover:text-primary-800 transition-colors">
                  Plateforme
                </span>
                <span className="text-[11px] uppercase tracking-wider text-ink-400 font-medium hidden sm:block">
                  Ressources pédagogiques
                </span>
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-1" aria-label="Navigation principale">
              <Link
                to="/"
                className={`px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                  isHome ? 'bg-primary-50 text-primary-900' : 'text-ink-600 hover:bg-ink-100/80 hover:text-ink-900'
                }`}
              >
                Accueil
              </Link>
              <Link
                to="/recherche"
                className={`px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                  isRecherche ? 'bg-primary-50 text-primary-900' : 'text-ink-600 hover:bg-ink-100/80 hover:text-ink-900'
                }`}
              >
                Recherche
              </Link>
              {auth.accessToken && (isAdmin || !auth.user) && (
                <Link to="/admin" className="btn-primary text-sm py-2">
                  Espace gestion
                </Link>
              )}
              {auth.accessToken && (
                <button type="button" className="text-sm font-medium text-ink-500 hover:text-red-600 px-2 py-2 rounded-xl transition-colors" onClick={onLogout}>
                  Déconnexion
                </button>
              )}
              {!auth.accessToken && (
                <Link to="/admin/login" className="text-sm font-medium text-ink-500 hover:text-primary-700 px-2 py-2">
                  Connexion gestionnaire
                </Link>
              )}
            </nav>

            <button
              type="button"
              className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-xl border border-ink-200 text-ink-700 hover:bg-ink-50"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <span className="sr-only">{mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}</span>
              {!mobileOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>

          <form onSubmit={rechercher} className="flex-1 w-full min-w-0 md:max-w-md" role="search">
            <label className="sr-only" htmlFor="header-search">
              Rechercher dans les ressources
            </label>
            <div className="relative">
              <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400 pointer-events-none" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                id="header-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                type="search"
                placeholder="Cours, matière, mot-clé…"
                className="input pl-10 py-2.5 bg-ink-50/80 border-ink-200/80"
                autoComplete="off"
              />
            </div>
          </form>
        </div>

        {mobileOpen && (
          <div id="mobile-nav" className="md:hidden border-t border-ink-100 py-3 flex flex-col gap-1">
            <Link to="/" className="px-3 py-2.5 rounded-xl text-sm font-medium text-ink-700 hover:bg-ink-100" onClick={() => setMobileOpen(false)}>
              Accueil
            </Link>
            <Link to="/recherche" className="px-3 py-2.5 rounded-xl text-sm font-medium text-ink-700 hover:bg-ink-100" onClick={() => setMobileOpen(false)}>
              Recherche
            </Link>
            {auth.accessToken && (isAdmin || !auth.user) && (
              <Link to="/admin" className="px-3 py-2.5 rounded-xl text-sm font-semibold text-primary-800 bg-primary-50" onClick={() => setMobileOpen(false)}>
                Espace gestion
              </Link>
            )}
            {auth.accessToken && (
              <button type="button" className="text-left px-3 py-2.5 text-sm text-red-600" onClick={() => { setMobileOpen(false); onLogout() }}>
                Déconnexion
              </button>
            )}
            {!auth.accessToken && (
              <Link to="/admin/login" className="px-3 py-2.5 rounded-xl text-sm text-ink-600" onClick={() => setMobileOpen(false)}>
                Connexion gestionnaire
              </Link>
            )}
          </div>
        )}
      </div>
    </header>
  )
}
