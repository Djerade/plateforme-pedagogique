import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { catalogueApi } from '@/api/catalogue'
import { BreadcrumbNav } from '@/components/layout/BreadcrumbNav'

export function InstitutPage() {
  const { id } = useParams()
  const [institut, setInstitut] = useState(null)
  const [filieres, setFilieres] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const [instRes, filRes] = await Promise.all([
          catalogueApi.getInstitut(id),
          catalogueApi.getInstitutFilieres(id),
        ])
        if (!cancelled) {
          setInstitut(instRes.data)
          setFilieres(filRes.data)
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
      <BreadcrumbNav crumbs={[{ label: institut?.nom || '…' }]} />

      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-32 skeleton" />
          ))}
        </div>
      )}

      {institut && (
        <>
          <header className="mb-10 max-w-3xl">
            <h1 className="font-display text-3xl md:text-display-sm font-semibold text-ink-900">{institut.nom}</h1>
            {institut.description && <p className="mt-3 text-ink-600 leading-relaxed">{institut.description}</p>}
          </header>

          <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-400 mb-4">Filières</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filieres.map((filiere) => (
              <Link key={filiere.id} to={`/filieres/${filiere.id}`} className="card-interactive p-6 group">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3 className="font-display font-semibold text-lg text-ink-900 group-hover:text-primary-800 transition-colors">{filiere.nom}</h3>
                  <span className="text-xs font-medium text-ink-400 shrink-0">{filiere.nb_niveaux} niv.</span>
                </div>
                {filiere.sigle && <p className="text-sm text-ink-500">{filiere.sigle}</p>}
                {filiere.description && <p className="text-sm text-ink-600 mt-2 line-clamp-2">{filiere.description}</p>}
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
