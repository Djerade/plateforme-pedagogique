import { useState, useMemo } from 'react'

export function CatalogueSection({ items = [], champs = ['nom'], extra = null, loading, onCreate, onDelete }) {
  const initialForm = useMemo(() => {
    const o = {}
    champs.forEach((c) => {
      o[c] = ''
    })
    if (extra) o[extra.key] = ''
    return o
  }, [champs, extra])

  const [form, setForm] = useState(initialForm)

  function setField(k, v) {
    setForm((f) => ({ ...f, [k]: v }))
  }

  function submit(e) {
    e.preventDefault()
    onCreate({ ...form })
    const reset = { ...initialForm }
    champs.forEach((c) => {
      reset[c] = ''
    })
    if (extra) reset[extra.key] = ''
    setForm(reset)
  }

  return (
    <div>
      <form onSubmit={submit} className="card p-4 md:p-5 mb-6 flex flex-wrap gap-4 items-end">
        {champs.map((champ) => (
          <div key={champ} className="flex-1 min-w-[140px]">
            <label className="block text-xs font-semibold uppercase tracking-wide text-ink-500 mb-2 capitalize">{champ}</label>
            <input
              value={form[champ] ?? ''}
              onChange={(e) => setField(champ, e.target.value)}
              required={champ === 'nom'}
              className="input text-sm"
              placeholder={champ}
            />
          </div>
        ))}
        {extra && (
          <div className="flex-1 min-w-[140px]">
            <label className="block text-xs font-semibold uppercase tracking-wide text-ink-500 mb-2">{extra.label} *</label>
            <select value={form[extra.key] ?? ''} onChange={(e) => setField(extra.key, e.target.value)} className="input text-sm" required>
              <option disabled value="">
                Choisir
              </option>
              {extra.options.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.nom}
                </option>
              ))}
            </select>
          </div>
        )}
        <button type="submit" className="btn-primary text-sm py-2.5 shrink-0">
          + Ajouter
        </button>
      </form>

      {loading ? (
        <div className="text-center py-12 text-ink-500">
          <span className="inline-block w-6 h-6 border-2 border-primary-500 border-t-transparent rounded-full animate-spin mb-2" />
          <p className="text-sm">Chargement…</p>
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-ink-200 py-12 text-center text-ink-500 text-sm">Aucun élément pour le moment.</div>
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[480px]">
              <thead className="bg-ink-50 border-b border-ink-200">
                <tr>
                  {champs.map((champ) => (
                    <th key={champ} className="text-left px-4 py-3 font-semibold text-ink-600 capitalize">
                      {champ}
                    </th>
                  ))}
                  {extra && <th className="text-left px-4 py-3 font-semibold text-ink-600">{extra.label}</th>}
                  <th className="w-24 px-4 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-100">
                {items.map((item) => (
                  <tr key={item.id} className="hover:bg-ink-50/80 transition-colors">
                    {champs.map((champ) => (
                      <td key={champ} className="px-4 py-3 text-ink-800">
                        {item[champ] || '—'}
                      </td>
                    ))}
                    {extra && (
                      <td className="px-4 py-3 text-ink-600">
                        {extra.options.find((o) => o.id === item[extra.key])?.nom || item[extra.key] || '—'}
                      </td>
                    )}
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        className="text-red-600 hover:text-red-800 text-xs font-medium px-2 py-1 rounded-lg hover:bg-red-50 transition-colors"
                        onClick={() => onDelete(item.id)}
                      >
                        Supprimer
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
