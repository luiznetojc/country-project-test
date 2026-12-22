<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import AppHeader from '../components/AppHeader.vue'
import { apiFetch, formatDate } from '../api'
import { getToken, parseJwt } from '../auth'
import { trips, tripsLoaded } from '../stores/trips'

const router = useRouter()
const userName = ref('')
const loadError = ref(false)

const greeting = computed(() => (userName.value ? `Olá, ${userName.value}` : 'Olá!'))

async function loadUserName() {
  const payload = parseJwt(getToken())
  if (!payload) return
  const response = await apiFetch(`/users/${payload.sub}`)
  if (!response || !response.ok) return
  const user = await response.json()
  userName.value = user.name
}

async function loadTrips() {
  const response = await apiFetch('/trips')
  if (!response) return
  if (!response.ok) {
    loadError.value = true
    return
  }
  trips.value = await response.json()
  tripsLoaded.value = true
}

onMounted(() => {
  loadUserName()
  loadTrips()
})
</script>

<template>
  <AppHeader :title="greeting" />

  <main class="dashboard-content">
    <div class="dashboard-toolbar">
      <h1>Minhas Viagens</h1>
      <button class="btn-new-trip" @click="router.push('/nova-viagem')">+ Nova Viagem</button>
    </div>

    <div class="trips-grid">
      <div v-if="loadError" class="empty-state">Não foi possível carregar suas viagens.</div>

      <div v-else-if="tripsLoaded && trips.length === 0" class="empty-state">
        Você ainda não tem viagens cadastradas. Clique em "+ Nova Viagem" para começar!
      </div>

      <template v-else>
        <div
          v-for="trip in trips"
          :key="trip.id"
          class="trip-card"
          @click="router.push(`/viagem/${trip.id}`)"
        >
          <h3>{{ trip.title }}</h3>
          <div class="destination">{{ trip.destination }}</div>
          <div class="dates">{{ formatDate(trip.startDate) }} — {{ formatDate(trip.endDate) }}</div>
        </div>
      </template>
    </div>
  </main>
</template>