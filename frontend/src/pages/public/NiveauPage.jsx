import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { catalogueApi } from '@/api/catalogue'
import { BreadcrumbNav } from '@/components/layout/BreadcrumbNav'

export function NiveauPage() {
  const { id } = useParams()
  const [niveau, setNiveau] = useState(null)
  const [matieres, setMatieres] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const [nivRes, matRes] = await Promise.all([catalogueApi.getNiveau(id), catalogueApi.getNiveauMatieres(id)])
        if (!cancelled) {
          setNiveau(nivRes.data)
          setMatieres(matRes.data)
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
      <BreadcrumbNav crumbs={[{ label: niveau?.nom || '…' }]} />

      {!loading && niveau && (
        <>
          <header className="mb-10">
            <h1 className="font-display text-3xl md:text-display-sm font-semibold text-ink-900">{niveau.nom}</h1>
          </header>

          <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-400 mb-4">Matières</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {matieres.map((matiere) => (
              <Link key={matiere.id} to={`/matieres/${matiere.id}`} className="card-interactive p-5 flex items-center justify-between gap-4 group">
                <div>
                  {matiere.code && <p className="text-xs text-ink-400 font-mono mb-0.5">{matiere.code}</p>}
                  <span className="font-semibold text-ink-900 group-hover:text-primary-800 transition-colors">{matiere.nom}</span>
                  <p className="text-sm text-ink-500 mt-0.5">{matiere.nb_ressources} ressource(s)</p>
                </div>
                <svg className="w-5 h-5 text-ink-300 group-hover:text-primary-500 transition-colors shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            ))}
          </div>
        </>
      )}

      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-28 skeleton" />
          ))}
        </div>
      )}
    </div>
  )
}
