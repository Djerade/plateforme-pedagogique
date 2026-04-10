import { Outlet } from 'react-router-dom'
import { AppHeader } from '@/components/layout/AppHeader'
import { AppFooter } from '@/components/layout/AppFooter'

export function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-ink-50">
      <a href="#main-content" className="skip-link">
        Aller au contenu
      </a>
      <AppHeader />
      <main id="main-content" className="flex-1 outline-none" tabIndex={-1}>
        <Outlet />
      </main>
      <AppFooter />
    </div>
  )
}
