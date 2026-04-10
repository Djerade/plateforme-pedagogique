import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { catalogueApi } from '@/api/catalogue'

export function HomePage() {
  const [instituts, setInstituts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      setLoading(true)
      setError(null)
      try {
        const { data } = await catalogueApi.getInstituts()
        if (!cancelled) setInstituts(data.results || data)
      } catch {
        if (!cancelled) setError('Impossible de charger les instituts.')
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div>
      <section className="relative overflow-hidden bg-hero-mesh border-b border-ink-200/60">
        <div className="page-shell pb-10 md:pb-14 pt-6 md:pt-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-primary-800 tracking-wide uppercase mb-3">Bibliothèque ouverte</p>
            <h1 className="font-display text-display md:text-4xl font-semibold text-ink-900 mb-4">Vos cours et sujets, organisés simplement</h1>
            <p className="text-lg text-ink-600 leading-relaxed">
              Parcourez les instituts, filières et matières pour trouver les PDF dont vous avez besoin — aperçu en ligne et téléchargement en un clic.
            </p>
          </div>
        </div>
      </section>

      <section className="page-shell -mt-4">
        <h2 className="sr-only">Liste des instituts</h2>

        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-40 skeleton" />
            ))}
          </div>
        )}

        {error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-8 text-center text-red-800">
            <p className="font-medium">{error}</p>
            <p className="text-sm mt-2 text-red-700/80">Vérifiez votre connexion ou réessayez plus tard.</p>
          </div>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {instituts.map((institut) => (
              <Link
                key={institut.id}
                to={`/instituts/${institut.id}`}
                className="card-interactive p-6 flex flex-col gap-4 group"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-100 to-primary-50 text-primary-800 font-bold text-sm ring-1 ring-primary-100">
                    {(institut.sigle || institut.nom).substring(0, 2).toUpperCase()}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wide text-ink-400 tabular-nums">
                    {institut.nb_filieres} filière{institut.nb_filieres !== 1 ? 's' : ''}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-ink-900 group-hover:text-primary-800 transition-colors">{institut.nom}</h3>
                  {institut.sigle && <p className="text-sm text-ink-500 mt-0.5">{institut.sigle}</p>}
                  {institut.description && <p className="text-sm text-ink-600 mt-3 line-clamp-2 leading-relaxed">{institut.description}</p>}
                </div>
                <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-primary-700 group-hover:gap-2 transition-all">
                  Explorer
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
