import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/stores/authStore'

export function LoginPage() {
  const navigate = useNavigate()
  const login = useAuthStore((s) => s.login)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function submit(e) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      await login(username, password)
      navigate('/admin', { replace: true })
    } catch (err) {
      const d = err.response?.data
      if (typeof d === 'string') setError(d)
      else if (d?.detail) setError(Array.isArray(d.detail) ? d.detail[0] : d.detail)
      else if (d?.non_field_errors?.length) setError(d.non_field_errors[0])
      else setError('Identifiants incorrects.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 text-white shadow-md mb-5">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h1 className="font-display text-2xl font-semibold text-ink-900">Espace gestionnaire</h1>
          <p className="text-sm text-ink-500 mt-2 leading-relaxed">Connexion réservée aux personnes habilitées</p>
        </div>

        <div className="card p-6 md:p-8 shadow-card-hover">
          <form onSubmit={submit} className="space-y-5">
            <div>
              <label htmlFor="login-user" className="block text-xs font-semibold uppercase tracking-wide text-ink-500 mb-2">
                Identifiant
              </label>
              <input
                id="login-user"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                type="text"
                className="input"
                required
                autoComplete="username"
                placeholder="nom_utilisateur"
              />
            </div>
            <div>
              <label htmlFor="login-pass" className="block text-xs font-semibold uppercase tracking-wide text-ink-500 mb-2">
                Mot de passe
              </label>
              <input
                id="login-pass"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                className="input"
                required
                autoComplete="current-password"
                placeholder="••••••••"
              />
            </div>
            {error && (
              <div className="text-sm text-red-800 bg-red-50 border border-red-100 rounded-xl px-4 py-3" role="alert">
                {error}
              </div>
            )}
            <button type="submit" className="btn-primary w-full justify-center" disabled={loading}>
              {loading ? 'Connexion…' : 'Se connecter'}
            </button>
          </form>
        </div>

        <p className="text-center mt-8">
          <Link to="/" className="text-sm text-ink-500 hover:text-primary-700 transition-colors">
            ← Retour à l&apos;accueil public
          </Link>
        </p>
      </div>
    </div>
  )
}
