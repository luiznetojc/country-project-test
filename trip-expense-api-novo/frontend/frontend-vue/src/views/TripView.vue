<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import AppHeader from '../components/AppHeader.vue'
import { apiFetch, formatDate, errorMessage, API_BASE_URL } from '../api'

const route = useRoute()
const trip = ref(null)
const notFound = ref(false)

onMounted(async () => {
  const response = await apiFetch(`/trips/${route.params.id}`)
  if (!response) return
  if (!response.ok) {
    notFound.value = true
    return
  }
  trip.value = await response.json()
})

const selectedFile = ref(null)
const previewUrl = ref('')
const uploading = ref(false)
const uploadError = ref('')

const MAX_IMAGE_SIZE = 5 * 1024 * 1024
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp']

const coverUrl = computed(() =>
  trip.value?.imageUrl ? `${API_BASE_URL}${trip.value.imageUrl}` : ''
)

function onFileChange(event) {
  uploadError.value = ''
  if (previewUrl.value) URL.revokeObjectURL(previewUrl.value)
  selectedFile.value = null
  previewUrl.value = ''

  const file = event.target.files[0]
  if (!file) return

  if (!ALLOWED_TYPES.includes(file.type)) {
    uploadError.value = 'Escolha uma imagem JPG, PNG ou WEBP.'
    return
  }
  if (file.size > MAX_IMAGE_SIZE) {
    uploadError.value = 'A imagem deve ter no máximo 5 MB.'
    return
  }

  selectedFile.value = file
  previewUrl.value = URL.createObjectURL(file)
}

async function uploadCover() {
  if (!selectedFile.value) return
  uploading.value = true
  uploadError.value = ''

  const formData = new FormData()
  formData.append('image', selectedFile.value)

  try {
    const response = await apiFetch(`/trips/upload/${trip.value.id}`, {
      method: 'POST',
      body: formData
    })
    if (!response) return

    const data = await response.json()
    if (!response.ok) {
      uploadError.value = errorMessage(data, 'Não foi possível enviar a imagem.')
      return
    }

    trip.value = data
    selectedFile.value = null
    previewUrl.value = ''
  } finally {
    uploading.value = false
  }
}

</script>

<template>
  <AppHeader title="Trip Expense" />

  <main class="trip-detail-content">
    <RouterLink to="/" class="back-link">&larr; Voltar para Dashboard</RouterLink>

    <div v-if="notFound" class="empty-state">Viagem não encontrada.</div>

    <div v-else-if="trip" class="trip-detail-card">
      <img v-if="coverUrl" :src="coverUrl" alt="Capa da viagem" class="trip-cover" />
      <h1>{{ trip.title }}</h1>
      <div class="destination">{{ trip.destination }}</div>

      <div class="detail-row">
        <div class="detail-item">
          <span>Data de Início</span>
          <strong>{{ formatDate(trip.startDate) }}</strong>
        </div>
        <div class="detail-item">
          <span>Data de Fim</span>
          <strong>{{ formatDate(trip.endDate) }}</strong>
        </div>
      </div>

      <div class="cover-upload">
        <h2>Foto de capa</h2>
        <input type="file" accept="image/jpeg,image/png,image/webp" @change="onFileChange" />
        <img v-if="previewUrl" :src="previewUrl" alt="Pré-visualização" class="cover-preview" />
        <button v-if="selectedFile" :disabled="uploading" @click="uploadCover">
          {{ uploading ? 'Enviando...' : 'Salvar capa' }}
        </button>
        <p v-if="uploadError" class="upload-error">{{ uploadError }}</p>
      </div>
      
      <div class="expenses-section">
        <h2>Despesas</h2>
        <div class="expenses-placeholder">
          O controle de despesas será implementado em um módulo futuro.
        </div>
      </div>
    </div>
  </main>
</template>