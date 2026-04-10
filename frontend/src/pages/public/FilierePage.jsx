import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { catalogueApi } from '@/api/catalogue'
import { BreadcrumbNav } from '@/components/layout/BreadcrumbNav'

export function FilierePage() {
  const { id } = useParams()
  const [filiere, setFiliere] = useState(null)
  const [niveaux, setNiveaux] = useState([])
  const [loading, setLoading] = useState(true)

  const crumbs = useMemo(() => {
    if (!filiere) return [{ label: '…' }]
    return [
      filiere.institut ? { label: 'Institut', to: `/instituts/${filiere.institut}` } : null,
      { label: filiere.nom },
    ].filter(Boolean)
  }, [filiere])

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const [filRes, nivRes] = await Promise.all([catalogueApi.getFiliere(id), catalogueApi.getFilierNiveaux(id)])
        if (!cancelled) {
          setFiliere(filRes.data)
          setNiveaux(nivRes.data)
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [id])

  return (
    <div className="page-shell">
      <BreadcrumbNav crumbs={crumbs} />

      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-28 skeleton" />
          ))}
        </div>
      )}

      {filiere && (
        <>
          <header className="mb-10">
            <h1 className="font-display text-3xl md:text-display-sm font-semibold text-ink-900">{filiere.nom}</h1>
          </header>

          <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-400 mb-4">Niveaux</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {niveaux.map((niveau) => (
              <Link key={niveau.id} to={`/niveaux/${niveau.id}`} className="card-interactive p-5 flex items-center justify-between gap-4 group">
                <div>
                  <span className="font-semibold text-ink-900 group-hover:text-primary-800 transition-colors">{niveau.nom}</span>
                  <p className="text-sm text-ink-500 mt-0.5">{niveau.nb_matieres} matière(s)</p>
                </div>
                <svg className="w-5 h-5 text-ink-300 group-hover:text-primary-500 transition-colors shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
