import { Outlet } from 'react-router-dom'
import { AdminHeader } from '@/components/layout/AdminHeader'

export function AdminLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-ink-50">
      <AdminHeader />
      <Outlet />
    </div>
  )
}
