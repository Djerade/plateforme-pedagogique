<template>
  <div class="max-w-2xl mx-auto px-4 py-8">
    <div class="flex items-center gap-3 mb-8">
      <router-link to="/admin" class="text-gray-400 hover:text-gray-700">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </router-link>
      <h1 class="text-2xl font-bold text-gray-900">Publier une ressource</h1>
    </div>

    <div v-if="success" class="card p-8 text-center">
      <svg class="w-12 h-12 text-green-500 mx-auto mb-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <h2 class="text-lg font-semibold text-gray-900 mb-2">Ressource publiée avec succès</h2>
      <div class="flex gap-3 justify-center mt-4">
        <button @click="reset" class="btn-primary">Publier une autre</button>
        <router-link to="/admin/ressources" class="btn-secondary">Voir les ressources</router-link>
      </div>
    </div>

    <div v-else class="card p-6">
      <!-- Sélection hiérarchique -->
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6 pb-6 border-b border-gray-100">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Institut *</label>
          <select v-model="selectedInstitut" @change="onInstitutChange" class="input" required>
            <option disabled value="">Choisir</option>
            <option v-for="i in instituts" :key="i.id" :value="i.id">{{ i.sigle || i.nom }}</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Filière *</label>
          <select v-model="selectedFiliere" @change="onFiliereChange" class="input" :disabled="!filieres.length">
            <option disabled value="">Choisir</option>
            <option v-for="f in filieres" :key="f.id" :value="f.id">{{ f.sigle || f.nom }}</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Niveau *</label>
          <select v-model="selectedNiveau" @change="onNiveauChange" class="input" :disabled="!niveaux.length">
            <option disabled value="">Choisir</option>
            <option v-for="n in niveaux" :key="n.id" :value="n.id">{{ n.nom }}</option>
          </select>
        </div>
      </div>

      <UploadForm
        :matieres="matieres"
        @success="success = true"
        @cancel="$router.push('/admin/ressources')"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { catalogueApi } from '@/api/catalogue'
import UploadForm from '@/components/ressources/UploadForm.vue'

const success = ref(false)
const instituts = ref([])
const filieres = ref([])
const niveaux = ref([])
const matieres = ref([])
const selectedInstitut = ref('')
const selectedFiliere = ref('')
const selectedNiveau = ref('')

onMounted(async () => {
  const { data } = await catalogueApi.getInstituts()
  instituts.value = data.results || data
})

async function onInstitutChange() {
  selectedFiliere.value = ''
  selectedNiveau.value = ''
  filieres.value = []
  niveaux.value = []
  matieres.value = []
  if (!selectedInstitut.value) return
  const { data } = await catalogueApi.getInstitutFilieres(selectedInstitut.value)
  filieres.value = data
}

async function onFiliereChange() {
  selectedNiveau.value = ''
  niveaux.value = []
  matieres.value = []
  if (!selectedFiliere.value) return
  const { data } = await catalogueApi.getFilierNiveaux(selectedFiliere.value)
  niveaux.value = data
}

async function onNiveauChange() {
  matieres.value = []
  if (!selectedNiveau.value) return
  const { data } = await catalogueApi.getNiveauMatieres(selectedNiveau.value)
  matieres.value = data
}

function reset() {
  success.value = false
  selectedInstitut.value = ''
  selectedFiliere.value = ''
  selectedNiveau.value = ''
  filieres.value = []
  niveaux.value = []
  matieres.value = []
}
</script>
