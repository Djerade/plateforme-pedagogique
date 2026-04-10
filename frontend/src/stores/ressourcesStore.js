import { create } from 'zustand'
import { ressourcesApi } from '@/api/ressources'

export const useRessourcesStore = create((set, get) => ({
  ressources: [],
  total: 0,
  loading: false,
  error: null,

  fetchRessources: async (params = {}) => {
    set({ loading: true, error: null })
    try {
      const { data } = await ressourcesApi.getRessources(params)
      const list = data.results || data
      set({
        ressources: list,
        total: data.count ?? list.length,
        loading: false,
      })
    } catch {
      set({ error: 'Impossible de charger les ressources.', loading: false })
    }
  },

  deleteRessource: async (id) => {
    await ressourcesApi.deleteRessource(id)
    set((s) => ({
      ressources: s.ressources.filter((r) => r.id !== id),
      total: Math.max(0, s.total - 1),
    }))
  },
}))
