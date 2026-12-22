<script setup>
import { useRouter } from 'vue-router'
import { clearToken } from '../auth'
import { resetTrips } from '../stores/trips'

defineProps({ title: { type: String, default: 'Trip Expense' } })
const router = useRouter()

function logout() {
  clearToken()
  resetTrips()
  router.push('/login')
}
</script>

<template>
  <header class="app-header">
    <h2>{{ title }}</h2>
    <button class="btn-logout" @click="logout">Sair</button>
  </header>
</template>