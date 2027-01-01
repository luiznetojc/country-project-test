<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import AppHeader from '../components/AppHeader.vue'
import { apiFetch, formatDate, API_BASE_URL } from '../api'
import { user } from '../auth'
import { trips, tripsLoaded } from '../stores/trips'

const router = useRouter()
const loadError = ref(false)

const greeting = computed(() => (user.value ? `Olá, ${user.value.name}` : 'Olá!'))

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
          <img v-if="trip.imageUrl" :src="`${API_BASE_URL}${trip.imageUrl}`" alt="" class="trip-card-cover" />
          <h3>{{ trip.title }}</h3>
          <div class="destination">{{ trip.destination }}</div>
          <div class="dates">{{ formatDate(trip.startDate) }} — {{ formatDate(trip.endDate) }}</div>
        </div>
      </template>
    </div>
  </main>
</template>