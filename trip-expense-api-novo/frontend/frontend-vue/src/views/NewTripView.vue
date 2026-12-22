<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { apiFetch, errorMessage } from '../api'
import { trips } from '../stores/trips'

const router = useRouter()
const error = ref('')
const form = ref({ title: '', destination: '', startDate: '', endDate: '' })

async function submit() {
  error.value = ''

  const response = await apiFetch('/trips', {
    method: 'POST',
    body: JSON.stringify(form.value)
  })
  if (!response) return

  const data = await response.json()
  if (!response.ok) {
    error.value = errorMessage(data, 'Não foi possível salvar a viagem.')
    return
  }

  trips.value.push(data)
  router.push('/')
}
</script>

<template>
  <div class="form-page">
    <RouterLink to="/" class="back-link">&larr; Voltar</RouterLink>
    <h1>Nova Viagem</h1>

    <div v-if="error" class="error-message show">{{ error }}</div>

    <form @submit.prevent="submit">
      <div class="form-group">
        <label for="title">Título</label>
        <input id="title" v-model="form.title" type="text" placeholder="Ex: Férias no Havaí" required />
      </div>
      <div class="form-group">
        <label for="destination">Destino</label>
        <input id="destination" v-model="form.destination" type="text" placeholder="Ex: Honolulu" required />
      </div>
      <div class="form-row">
        <div class="form-group">
          <label for="start-date">Data de Início</label>
          <input id="start-date" v-model="form.startDate" type="date" required />
        </div>
        <div class="form-group">
          <label for="end-date">Data de Fim</label>
          <input id="end-date" v-model="form.endDate" type="date" required />
        </div>
      </div>
      <button type="submit" class="btn-primary">Salvar Viagem</button>
    </form>
  </div>
</template>