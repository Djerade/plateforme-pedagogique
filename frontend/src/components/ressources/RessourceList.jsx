import { RessourceCard } from './RessourceCard'

export function RessourceList({ ressources = [], loading = false }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="h-52 skeleton" />
        ))}
      </div>
    )
  }

  if (ressources.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-ink-200 bg-ink-50/50 px-8 py-16 text-center" role="status">
        <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-ink-100 text-ink-400 mb-4">
          <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664" />
          </svg>
        </div>
        <p className="font-medium text-ink-700">Aucune ressource pour l&apos;instant</p>
        <p className="text-sm text-ink-500 mt-1">Affinez votre recherche ou choisissez une autre matière.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {ressources.map((r) => (
        <RessourceCard key={r.id} ressource={r} />
      ))}
    </div>
  )
}
