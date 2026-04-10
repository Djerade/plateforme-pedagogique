import { useState, useRef } from 'react'
import { ressourcesApi } from '@/api/ressources'

export function UploadForm({ matieres = [], onSuccess, onCancel }) {
  const [form, setForm] = useState({
    titre: '',
    type_ressource: 'cours',
    matiere: '',
    annee: '',
    description: '',
    fichier: null,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [fileError, setFileError] = useState(null)
  const [dragOver, setDragOver] = useState(false)
  const fileInputRef = useRef(null)

  function setField(key, v) {
    setForm((f) => ({ ...f, [key]: v }))
  }

  function validateAndSet(f) {
    setFileError(null)
    if (!f) return
    if (!f.name.toLowerCase().endsWith('.pdf')) {
      setFileError('Seuls les fichiers PDF sont acceptés.')
      return
    }
    if (f.size > 20 * 1024 * 1024) {
      setFileError('Le fichier dépasse 20 Mo.')
      return
    }
    setField('fichier', f)
  }

  async function submit(e) {
    e.preventDefault()
    if (!form.fichier) {
      setFileError('Veuillez sélectionner un fichier PDF.')
      return
    }
    setLoading(true)
    setError(null)
    try {
      const fd = new FormData()
      fd.append('titre', form.titre)
      fd.append('type_ressource', form.type_ressource)
      fd.append('matiere', form.matiere)
      fd.append('fichier', form.fichier)
      if (form.annee) fd.append('annee', String(form.annee))
      if (form.description) fd.append('description', form.description)
      await ressourcesApi.createRessource(fd)
      onSuccess?.()
    } catch (err) {
      setError(err.response?.data?.detail || "Une erreur est survenue lors de l'upload.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide text-ink-500 mb-2">Titre *</label>
        <input
          value={form.titre}
          onChange={(e) => setField('titre', e.target.value)}
          type="text"
          className="input"
          required
          placeholder="Ex: Cours de thermodynamique — Chapitre 1"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-ink-500 mb-2">Type *</label>
          <select value={form.type_ressource} onChange={(e) => setField('type_ressource', e.target.value)} className="input" required>
            <option value="cours">Cours</option>
            <option value="sujet">Sujet d&apos;examen</option>
            <option value="td">Travaux dirigés</option>
            <option value="tp">Travaux pratiques</option>
            <option value="autre">Autre</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-ink-500 mb-2">Année académique</label>
          <input
            value={form.annee}
            onChange={(e) => setField('annee', e.target.value ? Number(e.target.value) : '')}
            type="number"
            className="input"
            min={2000}
            max={new Date().getFullYear() + 1}
            placeholder="2024"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide text-ink-500 mb-2">Matière *</label>
        <select value={form.matiere} onChange={(e) => setField('matiere', e.target.value)} className="input" required>
          <option disabled value="">
            Choisir une matière
          </option>
          {matieres.map((m) => (
            <option key={m.id} value={String(m.id)}>
              {m.nom}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide text-ink-500 mb-2">Description</label>
        <textarea
          value={form.description}
          onChange={(e) => setField('description', e.target.value)}
          className="input resize-none"
          rows={2}
          placeholder="Description facultative…"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide text-ink-500 mb-2">Fichier PDF *</label>
        <div
          className={`border-2 border-dashed border-ink-200 rounded-xl p-6 text-center cursor-pointer hover:border-primary-400 hover:bg-primary-50/30 transition-colors ${
            dragOver ? 'border-primary-500 bg-primary-50/50 ring-2 ring-primary-200/50' : ''
          }`}
          onDragOver={(e) => {
            e.preventDefault()
            setDragOver(true)
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault()
            setDragOver(false)
            validateAndSet(e.dataTransfer.files[0])
          }}
          onClick={() => fileInputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && fileInputRef.current?.click()}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf"
            className="hidden"
            onChange={(e) => validateAndSet(e.target.files?.[0])}
          />
          {form.fichier ? (
            <>
              <svg className="w-8 h-8 mx-auto text-primary-600 mb-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p className="text-sm font-medium text-ink-900">{form.fichier.name}</p>
              <p className="text-xs text-ink-400 mt-1">{(form.fichier.size / 1024 / 1024).toFixed(2)} Mo</p>
            </>
          ) : (
            <>
              <svg className="w-8 h-8 mx-auto text-ink-300 mb-2" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.338-2.32 5.75 5.75 0 011.283 11.096H6.75z" />
              </svg>
              <p className="text-sm text-ink-600">
                Glisser-déposer ou <span className="text-primary-700 font-semibold">parcourir</span>
              </p>
              <p className="text-xs text-ink-400 mt-1">PDF uniquement — 20 Mo max</p>
            </>
          )}
        </div>
        {fileError && (
          <p className="text-xs text-red-700 mt-2" role="alert">
            {fileError}
          </p>
        )}
      </div>

      {error && (
        <div className="text-sm text-red-800 bg-red-50 border border-red-100 rounded-xl px-4 py-3" role="alert">
          {error}
        </div>
      )}

      <div className="flex gap-3 justify-end">
        <button type="button" onClick={onCancel} className="btn-secondary">
          Annuler
        </button>
        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? (
            <>
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
              </svg>
              Envoi en cours…
            </>
          ) : (
            'Publier la ressource'
          )}
        </button>
      </div>
    </form>
  )
}
