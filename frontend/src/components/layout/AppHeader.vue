<template>
  <header class="bg-white border-b border-gray-200 sticky top-0 z-50">
    <div class="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
      <router-link to="/" class="flex items-center gap-2 font-bold text-blue-700 text-lg shrink-0">
        <svg class="w-7 h-7" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
        <span class="hidden sm:inline">Plateforme Pédagogique</span>
      </router-link>

      <form @submit.prevent="rechercher" class="flex-1 max-w-md">
        <input
          v-model="query"
          type="search"
          placeholder="Rechercher un cours, une matière…"
          class="input text-sm"
        />
      </form>

      <nav class="flex items-center gap-3">
        <router-link to="/" class="text-sm text-gray-600 hover:text-blue-700">Accueil</router-link>
        <template v-if="auth.isAuthenticated">
          <router-link to="/admin" class="btn-primary text-sm py-1.5">
            Back-office
          </router-link>
          <button @click="auth.logout(); $router.push('/')" class="text-sm text-gray-500 hover:text-red-600">
            Déconnexion
          </button>
        </template>
        <template v-else>
          <router-link to="/admin/login" class="text-sm text-gray-500 hover:text-blue-700">Admin</router-link>
        </template>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const router = useRouter()
const query = ref('')

function rechercher() {
  if (query.value.trim()) {
    router.push({ name: 'Recherche', query: { q: query.value.trim() } })
    query.value = ''
  }
}
</script>
