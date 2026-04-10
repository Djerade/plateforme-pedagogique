import { Routes, Route, Navigate } from 'react-router-dom'
import { PublicLayout } from '@/layouts/PublicLayout'
import { AdminLayout } from '@/layouts/AdminLayout'
import { RequireAdmin } from '@/components/auth/RequireAdmin'
import { GuestOnly } from '@/components/auth/GuestOnly'

import { HomePage } from '@/pages/public/HomePage'
import { InstitutPage } from '@/pages/public/InstitutPage'
import { FilierePage } from '@/pages/public/FilierePage'
import { NiveauPage } from '@/pages/public/NiveauPage'
import { MatierePage } from '@/pages/public/MatierePage'
import { RecherchePage } from '@/pages/public/RecherchePage'
import { LoginPage } from '@/pages/admin/LoginPage'
import { DashboardPage } from '@/pages/admin/DashboardPage'
import { UploadPage } from '@/pages/admin/UploadPage'
import { RessourcesPage } from '@/pages/admin/RessourcesPage'
import { CataloguePage } from '@/pages/admin/CataloguePage'

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/instituts/:id" element={<InstitutPage />} />
        <Route path="/filieres/:id" element={<FilierePage />} />
        <Route path="/niveaux/:id" element={<NiveauPage />} />
        <Route path="/matieres/:id" element={<MatierePage />} />
        <Route path="/recherche" element={<RecherchePage />} />
        <Route
          path="/admin/login"
          element={
            <GuestOnly>
              <LoginPage />
            </GuestOnly>
          }
        />
      </Route>

      <Route path="/admin" element={<AdminLayout />}>
        <Route
          index
          element={
            <RequireAdmin>
              <DashboardPage />
            </RequireAdmin>
          }
        />
        <Route
          path="upload"
          element={
            <RequireAdmin>
              <UploadPage />
            </RequireAdmin>
          }
        />
        <Route
          path="ressources"
          element={
            <RequireAdmin>
              <RessourcesPage />
            </RequireAdmin>
          }
        />
        <Route
          path="catalogue"
          element={
            <RequireAdmin>
              <CataloguePage />
            </RequireAdmin>
          }
        />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
