import { useEffect, useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { catalogueApi } from '@/api/catalogue'
import { ressourcesApi } from '@/api/ressources'
import { BreadcrumbNav } from '@/components/layout/BreadcrumbNav'
import { RessourceList } from '@/components/ressources/RessourceList'

const types = [
  { value: 'cours', label: 'Cours' },
  { value: 'sujet', label: 'Sujets' },
  { value: 'td', label: 'TD' },
  { value: 'tp', label: 'TP' },
]

export function MatierePage() {
  const { id } = useParams()
  const [matiere, setMatiere] = useState(null)
  const [ressources, setRessources] = useState([])
  const [filtreType, setFiltreType] = useState('')
  const [loading, setLoading] = useState(true)

  const filtered = useMemo(() => {
    if (!filtreType) return ressources
    return ressources.filter((r) => r.type_ressource === filtreType)
  }, [ressources, filtreType])

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const [matRes, resRes] = await Promise.all([
          catalogueApi.getMatiere(id),
          ressourcesApi.getRessources({ matiere: id }),
        ])
        if (!cancelled) {
          setMatiere(matRes.data)
          setRessources(resRes.data.results || resRes.data)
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
      <BreadcrumbNav crumbs={[{ label: matiere?.nom || '…' }]} />

      {!loading && matiere && (
        <>
          <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <h1 className="font-display text-3xl md:text-display-sm font-semibold text-ink-900">{matiere.nom}</h1>
              {matiere.code && <p className="text-sm text-ink-500 font-mono mt-1">{matiere.code}</p>}
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrer par type de document">
              {types.map((type) => (
                <button
                  key={type.value}
                  type="button"
                  onClick={() => setFiltreType(filtreType === type.value ? '' : type.value)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
                    filtreType === type.value
                      ? 'bg-primary-600 text-white border-primary-600 shadow-sm'
                      : 'bg-white text-ink-600 border-ink-200 hover:border-primary-300 hover:text-ink-900'
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </header>
          <RessourceList ressources={filtered} loading={false} />
        </>
      )}

      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-44 skeleton" />
          ))}
        </div>
      )}
    </div>
  )
}
