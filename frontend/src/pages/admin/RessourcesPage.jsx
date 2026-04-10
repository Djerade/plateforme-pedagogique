import { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useRessourcesStore } from '@/stores/ressourcesStore'
import { AdminSidebar } from '@/components/layout/AdminSidebar'

const badgeMap = { cours: 'badge-cours', sujet: 'badge-sujet', td: 'badge-td', tp: 'badge-tp', autre: 'badge-autre' }

export function RessourcesPage() {
  const store = useRessourcesStore()
  const [search, setSearch] = useState('')
  const [filtreType, setFiltreType] = useState('')
  const [page, setPage] = useState(1)
  const pageSize = 20
  const [aSupprimer, setASupprimer] = useState(null)
  const debounceRef = useRef(null)

  function fetchData(p = page) {
    const params = { page: p, page_size: pageSize }
    if (search) params.search = search
    if (filtreType) params.type_ressource = filtreType
    store.fetchRessources(params)
  }

  useEffect(() => {
    useRessourcesStore.getState().fetchRessources({ page: 1, page_size: pageSize })
  }, [])

  function debouncedSearch(val) {
    setSearch(val)
    clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      setPage(1)
      const params = { page: 1, page_size: pageSize }
      if (val) params.search = val
      if (filtreType) params.type_ressource = filtreType
      store.fetchRessources(params)
    }, 350)
  }

  function onFiltreTypeChange(v) {
    setFiltreType(v)
    setPage(1)
    const params = { page: 1, page_size: pageSize }
    if (search) params.search = search
    if (v) params.type_ressource = v
    store.fetchRessources(params)
  }

  function changePage(delta) {
    const next = page + delta
    if (next < 1) return
    if ((next - 1) * pageSize >= store.total) return
    setPage(next)
    const params = { page: next, page_size: pageSize }
    if (search) params.search = search
    if (filtreType) params.type_ressource = filtreType
    store.fetchRessources(params)
  }

  async function supprimer() {
    if (!aSupprimer) return
    await store.deleteRessource(aSupprimer.id)
    setASupprimer(null)
    fetchData(page)
  }

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="flex-1 min-w-0 w-full">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-semibold text-ink-900">Ressources</h1>
            <p className="text-sm text-ink-500 mt-1">Recherchez, filtrez et supprimez des documents</p>
          </div>
          <Link to="/admin/upload" className="btn-primary shrink-0">
            + Ajouter
          </Link>
        </div>

        <div className="card p-4 md:p-5 mb-6 flex flex-col sm:flex-row flex-wrap gap-3">
          <input
            value={search}
            type="search"
            placeholder="Rechercher…"
            className="input flex-1 min-w-[200px] text-sm"
            aria-label="Rechercher une ressource"
            onChange={(e) => debouncedSearch(e.target.value)}
          />
          <select value={filtreType} className="input max-w-full sm:max-w-xs text-sm" onChange={(e) => onFiltreTypeChange(e.target.value)}>
            <option value="">Tous les types</option>
            <option value="cours">Cours</option>
            <option value="sujet">Sujets</option>
            <option value="td">TD</option>
            <option value="tp">TP</option>
            <option value="autre">Autre</option>
          </select>
          <span className="text-sm text-ink-500 self-center sm:ml-auto tabular-nums">{store.total} résultat(s)</span>
        </div>

        <div className="card overflow-hidden">
          {store.loading ? (
            <div className="p-12 text-center text-ink-500">Chargement…</div>
          ) : store.ressources.length === 0 ? (
            <div className="p-12 text-center text-ink-500">Aucune ressource trouvée.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[640px]">
                <thead className="bg-ink-50 border-b border-ink-200">
                  <tr>
                    <th className="text-left px-4 py-3 font-semibold text-ink-600">Titre</th>
                    <th className="text-left px-4 py-3 font-semibold text-ink-600 hidden sm:table-cell">Type</th>
                    <th className="text-left px-4 py-3 font-semibold text-ink-600 hidden md:table-cell">Matière</th>
                    <th className="text-left px-4 py-3 font-semibold text-ink-600 hidden lg:table-cell">Année</th>
                    <th className="text-left px-4 py-3 font-semibold text-ink-600 hidden lg:table-cell">DL</th>
                    <th className="px-4 py-3 w-24" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink-100">
                  {store.ressources.map((r) => (
                    <tr key={r.id} className="hover:bg-ink-50/80 transition-colors">
                      <td className="px-4 py-3 font-medium text-ink-900 max-w-xs truncate">{r.titre}</td>
                      <td className="px-4 py-3 hidden sm:table-cell">
                        <span className={badgeMap[r.type_ressource] || 'badge-autre'}>{r.type_label}</span>
                      </td>
                      <td className="px-4 py-3 text-ink-600 hidden md:table-cell">{r.matiere_nom}</td>
                      <td className="px-4 py-3 text-ink-500 hidden lg:table-cell tabular-nums">{r.annee || '—'}</td>
                      <td className="px-4 py-3 text-ink-500 hidden lg:table-cell tabular-nums">{r.nb_telechargements}</td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          className="text-red-600 hover:text-red-800 text-xs font-medium px-2 py-1 rounded-lg hover:bg-red-50 transition-colors"
                          onClick={() => setASupprimer(r)}
                        >
                          Supprimer
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {store.total > pageSize && (
          <div className="flex justify-center items-center gap-3 mt-8">
            <button
              type="button"
              className="btn-secondary text-sm py-2 px-4"
              disabled={page <= 1}
              onClick={() => changePage(-1)}
            >
              Précédent
            </button>
            <span className="text-sm text-ink-600 tabular-nums">Page {page}</span>
            <button
              type="button"
              className="btn-secondary text-sm py-2 px-4"
              disabled={page * pageSize >= store.total}
              onClick={() => changePage(1)}
            >
              Suivant
            </button>
          </div>
        )}
      </div>

      {aSupprimer && (
        <div className="fixed inset-0 bg-ink-900/50 backdrop-blur-sm flex items-center justify-center z-50 px-4" role="dialog" aria-modal="true">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-card-hover border border-ink-100">
            <h2 className="font-display text-lg font-semibold text-ink-900 mb-2">Confirmer la suppression</h2>
            <p className="text-sm text-ink-600 mb-6">
              Supprimer <strong className="text-ink-900">{aSupprimer.titre}</strong> ? Cette action est définitive.
            </p>
            <div className="flex gap-3 justify-end">
              <button type="button" className="btn-secondary text-sm" onClick={() => setASupprimer(null)}>
                Annuler
              </button>
              <button type="button" className="btn-danger text-sm" onClick={supprimer}>
                Supprimer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
