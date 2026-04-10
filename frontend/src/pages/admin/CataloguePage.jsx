import { useEffect, useState } from 'react'
import { catalogueApi } from '@/api/catalogue'
import { AdminSidebar } from '@/components/layout/AdminSidebar'
import { CatalogueSection } from '@/components/catalogue/CatalogueSection'

const tabs = [
  { key: 'instituts', label: 'Instituts' },
  { key: 'filieres', label: 'Filières' },
  { key: 'niveaux', label: 'Niveaux' },
  { key: 'matieres', label: 'Matières' },
]

export function CataloguePage() {
  const [activeTab, setActiveTab] = useState('instituts')
  const [loading] = useState(false)
  const [instituts, setInstituts] = useState([])
  const [filieres, setFilieres] = useState([])
  const [niveaux, setNiveaux] = useState([])
  const [matieres, setMatieres] = useState([])
  const [filtreInstitut, setFiltreInstitut] = useState('')
  const [filtreFiliere, setFiltreFiliere] = useState('')
  const [filtreNiveau, setFiltreNiveau] = useState('')

  useEffect(() => {
    ;(async () => {
      const { data } = await catalogueApi.getInstituts()
      setInstituts(data.results || data)
      const fRes = await catalogueApi.getFilieres()
      setFilieres(fRes.data.results || fRes.data)
    })()
  }, [])

  async function loadFilieres(inst) {
    setFiltreInstitut(inst)
    setFiltreFiliere('')
    setNiveaux([])
    setMatieres([])
    const params = inst ? { institut: inst } : {}
    const { data } = await catalogueApi.getFilieres(params)
    setFilieres(data.results || data)
  }

  async function loadNiveaux(fil) {
    setFiltreFiliere(fil)
    setFiltreNiveau('')
    setMatieres([])
    const params = fil ? { filiere: fil } : {}
    const { data } = await catalogueApi.getNiveaux(params)
    setNiveaux(data.results || data)
  }

  async function loadMatieres(niv) {
    setFiltreNiveau(niv)
    const params = niv ? { niveau: niv } : {}
    const { data } = await catalogueApi.getMatieres(params)
    setMatieres(data.results || data)
  }

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="flex-1 min-w-0 w-full">
        <header className="mb-8">
          <h1 className="font-display text-2xl md:text-3xl font-semibold text-ink-900">Catalogue</h1>
          <p className="text-sm text-ink-500 mt-1">Instituts, filières, niveaux et matières</p>
        </header>

        <div className="flex gap-0 mb-8 border-b border-ink-200 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-3 text-sm font-semibold border-b-2 -mb-px whitespace-nowrap transition-colors ${
                activeTab === tab.key ? 'border-primary-600 text-primary-800' : 'border-transparent text-ink-500 hover:text-ink-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'instituts' && (
          <CatalogueSection
            items={instituts}
            champs={['nom', 'sigle', 'description']}
            loading={loading}
            onCreate={async (d) => {
              const r = await catalogueApi.createInstitut(d)
              setInstituts((prev) => [...prev, r.data])
            }}
            onDelete={async (id) => {
              await catalogueApi.deleteInstitut(id)
              setInstituts((prev) => prev.filter((i) => i.id !== id))
            }}
          />
        )}

        {activeTab === 'filieres' && (
          <>
            <div className="mb-6">
              <label className="block text-xs font-semibold uppercase tracking-wide text-ink-500 mb-2">Institut</label>
              <select value={filtreInstitut} className="input max-w-md text-sm" onChange={(e) => loadFilieres(e.target.value)}>
                <option value="">Tous</option>
                {instituts.map((i) => (
                  <option key={i.id} value={i.id}>
                    {i.sigle || i.nom}
                  </option>
                ))}
              </select>
            </div>
            <CatalogueSection
              items={filieres}
              champs={['nom', 'sigle', 'description']}
              extra={{ label: 'Institut', key: 'institut', options: instituts }}
              loading={loading}
              onCreate={async (d) => {
                const r = await catalogueApi.createFiliere(d)
                setFilieres((prev) => [...prev, r.data])
              }}
              onDelete={async (id) => {
                await catalogueApi.deleteFiliere(id)
                setFilieres((prev) => prev.filter((i) => i.id !== id))
              }}
            />
          </>
        )}

        {activeTab === 'niveaux' && (
          <>
            <div className="mb-6 flex flex-wrap gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-ink-500 mb-2">Institut</label>
                <select value={filtreInstitut} className="input max-w-xs text-sm" onChange={(e) => loadFilieres(e.target.value)}>
                  <option value="">Tous</option>
                  {instituts.map((i) => (
                    <option key={i.id} value={i.id}>
                      {i.sigle || i.nom}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-ink-500 mb-2">Filière</label>
                <select
                  value={filtreFiliere}
                  className="input max-w-xs text-sm"
                  disabled={!filieres.length}
                  onChange={(e) => loadNiveaux(e.target.value)}
                >
                  <option value="">Toutes</option>
                  {filieres.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.nom}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <CatalogueSection
              items={niveaux}
              champs={['nom', 'ordre']}
              extra={{ label: 'Filière', key: 'filiere', options: filieres }}
              loading={loading}
              onCreate={async (d) => {
                const r = await catalogueApi.createNiveau(d)
                setNiveaux((prev) => [...prev, r.data])
              }}
              onDelete={async (id) => {
                await catalogueApi.deleteNiveau(id)
                setNiveaux((prev) => prev.filter((i) => i.id !== id))
              }}
            />
          </>
        )}

        {activeTab === 'matieres' && (
          <>
            <div className="mb-6 flex flex-wrap gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-ink-500 mb-2">Filière</label>
                <select value={filtreFiliere} className="input max-w-xs text-sm" onChange={(e) => loadNiveaux(e.target.value)}>
                  <option value="">Toutes</option>
                  {filieres.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.nom}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-ink-500 mb-2">Niveau</label>
                <select
                  value={filtreNiveau}
                  className="input max-w-xs text-sm"
                  disabled={!niveaux.length}
                  onChange={(e) => loadMatieres(e.target.value)}
                >
                  <option value="">Tous</option>
                  {niveaux.map((n) => (
                    <option key={n.id} value={n.id}>
                      {n.nom}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <CatalogueSection
              items={matieres}
              champs={['nom', 'code', 'description']}
              extra={{ label: 'Niveau', key: 'niveau', options: niveaux }}
              loading={loading}
              onCreate={async (d) => {
                const r = await catalogueApi.createMatiere(d)
                setMatieres((prev) => [...prev, r.data])
              }}
              onDelete={async (id) => {
                await catalogueApi.deleteMatiere(id)
                setMatieres((prev) => prev.filter((i) => i.id !== id))
              }}
            />
          </>
        )}
      </div>
    </div>
  )
}
