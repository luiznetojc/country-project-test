<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import AppHeader from '../components/AppHeader.vue'
import { apiFetch, formatDate } from '../api'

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
</script>

<template>
  <AppHeader title="Trip Expense" />

  <main class="trip-detail-content">
    <RouterLink to="/" class="back-link">&larr; Voltar para Dashboard</RouterLink>

    <div v-if="notFound" class="empty-state">Viagem não encontrada.</div>

    <div v-else-if="trip" class="trip-detail-card">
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

      <div class="expenses-section">
        <h2>Despesas</h2>
        <div class="expenses-placeholder">
          O controle de despesas será implementado em um módulo futuro.
        </div>
      </div>
    </div>
  </main>
</template>