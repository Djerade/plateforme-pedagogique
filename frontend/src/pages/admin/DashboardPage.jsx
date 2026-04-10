import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuthStore } from '@/stores/authStore'
import { ressourcesApi } from '@/api/ressources'
import { catalogueApi } from '@/api/catalogue'
import { AdminSidebar } from '@/components/layout/AdminSidebar'

export function DashboardPage() {
  const auth = useAuthStore()
  const [stats, setStats] = useState([
    { label: 'Ressources', value: '…' },
    { label: 'Instituts', value: '…' },
    { label: 'Filières', value: '…' },
    { label: 'Matières', value: '…' },
  ])

  useEffect(() => {
    ;(async () => {
      try {
        const [resData, instData, filData, matData] = await Promise.all([
          ressourcesApi.getRessources({ page_size: 1 }),
          catalogueApi.getInstituts(),
          catalogueApi.getFilieres(),
          catalogueApi.getMatieres(),
        ])
        setStats([
          { label: 'Ressources', value: resData.data.count ?? '—' },
          { label: 'Instituts', value: (instData.data.results || instData.data).length },
          { label: 'Filières', value: (filData.data.results || filData.data).length },
          { label: 'Matières', value: (matData.data.results || matData.data).length },
        ])
      } catch {
        /* silencieux */
      }
    })()
  }, [])

  const quickLinks = [
    { to: '/admin/upload', label: 'Publier un PDF', desc: 'Cours, sujet, TD…', bg: 'bg-primary-100', color: 'text-primary-800' },
    { to: '/admin/ressources', label: 'Gérer les ressources', desc: 'Liste et suppression', bg: 'bg-emerald-100', color: 'text-emerald-800' },
    { to: '/admin/catalogue', label: 'Gérer le catalogue', desc: 'Instituts, filières…', bg: 'bg-violet-100', color: 'text-violet-800' },
  ]

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="flex-1 min-w-0 w-full">
        <header className="mb-8 md:mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-semibold text-ink-900">Tableau de bord</h1>
            <p className="text-ink-500 mt-1">
              Bonjour, <span className="font-medium text-ink-700">{auth.user?.username}</span>
            </p>
          </div>
          <Link to="/admin/upload" className="btn-primary shrink-0">
            Nouvelle ressource
          </Link>
        </header>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {stats.map((stat) => (
            <div key={stat.label} className="card p-5 border-ink-100">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-400">{stat.label}</p>
              <p className="text-2xl md:text-3xl font-bold text-ink-900 mt-2 tabular-nums">{stat.value}</p>
            </div>
          ))}
        </div>

        <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-400 mb-4">Raccourcis</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {quickLinks.map((link) => (
            <Link key={link.to} to={link.to} className="card-interactive p-5 flex items-start gap-4 group">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${link.bg}`}>
                <svg className={`w-5 h-5 ${link.color}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-ink-900 group-hover:text-primary-800 transition-colors">{link.label}</p>
                <p className="text-sm text-ink-500 mt-0.5">{link.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
