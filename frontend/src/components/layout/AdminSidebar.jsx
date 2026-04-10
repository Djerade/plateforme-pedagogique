import { Link, useLocation } from 'react-router-dom'

const items = [
  { to: '/admin', routeName: 'admin-index', label: 'Tableau de bord', end: true },
  { to: '/admin/upload', routeName: 'upload', label: 'Publier un PDF' },
  { to: '/admin/ressources', routeName: 'ressources', label: 'Ressources' },
  { to: '/admin/catalogue', routeName: 'catalogue', label: 'Catalogue' },
]

function IconDash() {
  return (
    <svg className="w-5 h-5 shrink-0 opacity-80" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
    </svg>
  )
}
function IconUpload() {
  return (
    <svg className="w-5 h-5 shrink-0 opacity-80" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
    </svg>
  )
}
function IconList() {
  return (
    <svg className="w-5 h-5 shrink-0 opacity-80" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
    </svg>
  )
}
function IconCatalogue() {
  return (
    <svg className="w-5 h-5 shrink-0 opacity-80" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
  )
}

const icons = [IconDash, IconUpload, IconList, IconCatalogue]

export function AdminSidebar() {
  const location = useLocation()

  function isActive(item, i) {
    if (item.end) return location.pathname === '/admin'
    return location.pathname === item.to || location.pathname.startsWith(`${item.to}/`)
  }

  return (
    <aside className="w-full lg:w-56 shrink-0">
      <nav aria-label="Navigation administration" className="lg:sticky lg:top-24 space-y-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-400 px-3 mb-3 hidden lg:block">Menu</p>
        <ul className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-1 lg:pb-0 -mx-1 px-1 lg:mx-0 lg:px-0 scrollbar-none">
          {items.map((item, i) => {
            const Icon = icons[i]
            const active = isActive(item, i)
            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
                    active ? 'bg-primary-50 text-primary-900 ring-1 ring-primary-100' : 'text-ink-600 hover:bg-ink-100/80'
                  }`}
                >
                  <Icon />
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </aside>
  )
}
