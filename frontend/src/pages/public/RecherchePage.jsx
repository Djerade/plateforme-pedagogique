import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useRessourcesStore } from '@/stores/ressourcesStore'
import { RessourceList } from '@/components/ressources/RessourceList'

export function RecherchePage() {
  const [searchParams] = useSearchParams()
  const q = searchParams.get('q') || ''
  const store = useRessourcesStore()

  useEffect(() => {
    if (q) useRessourcesStore.getState().fetchRessources({ search: q })
  }, [q])

  return (
    <div className="page-shell">
      <header className="mb-10 max-w-3xl">
        <h1 className="font-display text-2xl md:text-3xl font-semibold text-ink-900">
          Résultats pour <span className="text-primary-800">« {q} »</span>
        </h1>
        <p className="mt-2 text-ink-500">
          <span className="tabular-nums font-medium text-ink-700">{store.total}</span> résultat{store.total !== 1 ? 's' : ''} trouvé
          {store.total !== 1 ? 's' : ''}
        </p>
      </header>

      <RessourceList ressources={store.ressources} loading={store.loading} />
    </div>
  )
}
