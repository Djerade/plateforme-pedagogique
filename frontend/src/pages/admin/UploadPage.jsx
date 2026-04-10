import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { catalogueApi } from '@/api/catalogue'
import { UploadForm } from '@/components/ressources/UploadForm'
import { AdminSidebar } from '@/components/layout/AdminSidebar'

export function UploadPage() {
  const navigate = useNavigate()
  const [success, setSuccess] = useState(false)
  const [instituts, setInstituts] = useState([])
  const [filieres, setFilieres] = useState([])
  const [niveaux, setNiveaux] = useState([])
  const [matieres, setMatieres] = useState([])
  const [selectedInstitut, setSelectedInstitut] = useState('')
  const [selectedFiliere, setSelectedFiliere] = useState('')
  const [selectedNiveau, setSelectedNiveau] = useState('')

  useEffect(() => {
    ;(async () => {
      const { data } = await catalogueApi.getInstituts()
      setInstituts(data.results || data)
    })()
  }, [])

  async function onInstitutChange(id) {
    setSelectedInstitut(id)
    setSelectedFiliere('')
    setSelectedNiveau('')
    setFilieres([])
    setNiveaux([])
    setMatieres([])
    if (!id) return
    const { data } = await catalogueApi.getInstitutFilieres(id)
    setFilieres(data)
  }

  async function onFiliereChange(id) {
    setSelectedFiliere(id)
    setSelectedNiveau('')
    setNiveaux([])
    setMatieres([])
    if (!id) return
    const { data } = await catalogueApi.getFilierNiveaux(id)
    setNiveaux(data)
  }

  async function onNiveauChange(id) {
    setSelectedNiveau(id)
    setMatieres([])
    if (!id) return
    const { data } = await catalogueApi.getNiveauMatieres(id)
    setMatieres(data)
  }

  function reset() {
    setSuccess(false)
    setSelectedInstitut('')
    setSelectedFiliere('')
    setSelectedNiveau('')
    setFilieres([])
    setNiveaux([])
    setMatieres([])
  }

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="flex-1 min-w-0 w-full max-w-2xl">
        <div className="flex items-center gap-3 mb-8">
          <Link
            to="/admin"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-ink-200 text-ink-500 hover:bg-ink-50 hover:text-ink-800 transition-colors"
            aria-label="Retour au tableau de bord"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </Link>
          <div>
            <h1 className="font-display text-2xl font-semibold text-ink-900">Publier une ressource</h1>
            <p className="text-sm text-ink-500 mt-0.5">Renseignez la hiérarchie puis le fichier PDF</p>
          </div>
        </div>

        {success ? (
          <div className="card p-10 text-center">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-5">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="font-display text-xl font-semibold text-ink-900 mb-2">Publication réussie</h2>
            <p className="text-ink-600 text-sm mb-8">La ressource est disponible pour les étudiants.</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <button type="button" className="btn-primary" onClick={reset}>
                Publier une autre
              </button>
              <Link to="/admin/ressources" className="btn-secondary">
                Voir les ressources
              </Link>
            </div>
          </div>
        ) : (
          <div className="card p-6 md:p-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 pb-8 border-b border-ink-100">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-ink-500 mb-2">Institut *</label>
                <select
                  value={selectedInstitut}
                  onChange={(e) => onInstitutChange(e.target.value)}
                  className="input"
                  required
                >
                  <option disabled value="">
                    Choisir
                  </option>
                  {instituts.map((i) => (
                    <option key={i.id} value={i.id}>
                      {i.sigle || i.nom}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-ink-500 mb-2">Filière *</label>
                <select
                  value={selectedFiliere}
                  onChange={(e) => onFiliereChange(e.target.value)}
                  className="input"
                  disabled={!filieres.length}
                >
                  <option disabled value="">
                    Choisir
                  </option>
                  {filieres.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.sigle || f.nom}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-ink-500 mb-2">Niveau *</label>
                <select
                  value={selectedNiveau}
                  onChange={(e) => onNiveauChange(e.target.value)}
                  className="input"
                  disabled={!niveaux.length}
                >
                  <option disabled value="">
                    Choisir
                  </option>
                  {niveaux.map((n) => (
                    <option key={n.id} value={n.id}>
                      {n.nom}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <UploadForm matieres={matieres} onSuccess={() => setSuccess(true)} onCancel={() => navigate('/admin/ressources')} />
          </div>
        )}
      </div>
    </div>
  )
}
