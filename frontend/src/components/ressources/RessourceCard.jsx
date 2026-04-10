import { ressourcesApi } from '@/api/ressources'

const badgeMap = {
  cours: 'badge-cours',
  sujet: 'badge-sujet',
  td: 'badge-td',
  tp: 'badge-tp',
  autre: 'badge-autre',
}

export function RessourceCard({ ressource }) {
  const badgeClass = badgeMap[ressource.type_ressource] || 'badge-autre'
  const downloadUrl = ressourcesApi.getDownloadUrl(ressource.id)
  const previewUrl = ressourcesApi.getPreviewUrl(ressource.id)

  return (
    <article className="card p-5 flex flex-col h-full">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-semibold text-lg text-ink-900 leading-snug line-clamp-2">{ressource.titre}</h3>
          {ressource.description && (
            <p className="text-sm text-ink-600 mt-1.5 line-clamp-2 leading-relaxed">{ressource.description}</p>
          )}
        </div>
        <span className={`${badgeClass} shrink-0`}>{ressource.type_label}</span>
      </div>

      <div className="flex items-center gap-3 text-xs text-ink-500 mt-auto pt-4 border-t border-ink-100">
        {ressource.annee && <span className="tabular-nums">{ressource.annee}</span>}
        {ressource.annee && <span className="text-ink-300">·</span>}
        <span>
          {ressource.nb_telechargements} téléchargement{ressource.nb_telechargements !== 1 ? 's' : ''}
        </span>
      </div>

      <div className="flex gap-2 mt-4">
        <a href={previewUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary text-xs py-2 flex-1">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
          Aperçu
        </a>
        <a href={downloadUrl} className="btn-primary text-xs py-2 flex-1" download>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Télécharger
        </a>
      </div>
    </article>
  )
}
