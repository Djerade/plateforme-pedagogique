import { Fragment } from 'react'
import { Link } from 'react-router-dom'

export function BreadcrumbNav({ crumbs = [] }) {
  return (
    <nav className="mb-8" aria-label="Fil d'Ariane">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm">
        <li className="min-w-0">
          <Link to="/" className="text-ink-500 hover:text-primary-700 font-medium transition-colors">
            Accueil
          </Link>
        </li>
        {crumbs.map((crumb, i) => (
          <Fragment key={i}>
            <li aria-hidden="true" className="text-ink-300 select-none flex items-center">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </li>
            <li className="min-w-0">
              {crumb.to ? (
                <Link to={crumb.to} className="text-ink-500 hover:text-primary-700 font-medium transition-colors truncate block">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-ink-900 font-semibold truncate block" aria-current="page">
                  {crumb.label}
                </span>
              )}
            </li>
          </Fragment>
        ))}
      </ol>
    </nav>
  )
}
