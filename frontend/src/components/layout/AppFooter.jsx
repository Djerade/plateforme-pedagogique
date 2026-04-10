import { Link } from 'react-router-dom'

export function AppFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="mt-auto border-t border-ink-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          <div className="md:col-span-5">
            <p className="font-display font-semibold text-lg text-ink-900">Plateforme pédagogique</p>
            <p className="mt-2 text-sm text-ink-500 leading-relaxed max-w-sm">
              Accédez aux cours et sujets d&apos;examen classés par institut, filière, niveau et matière.
            </p>
          </div>
          <div className="md:col-span-3 md:col-start-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-400 mb-3">Explorer</p>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-ink-600 hover:text-primary-700 transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/recherche" className="text-ink-600 hover:text-primary-700 transition-colors">
                  Recherche
                </Link>
              </li>
            </ul>
          </div>
          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-400 mb-3">Gestion</p>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/admin/login" className="text-ink-600 hover:text-primary-700 transition-colors">
                  Connexion gestionnaire
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-8 border-t border-ink-100 flex flex-col sm:flex-row justify-between gap-3 text-sm text-ink-400">
          <p>© {year} — Tous droits réservés</p>
        </div>
      </div>
    </footer>
  )
}
