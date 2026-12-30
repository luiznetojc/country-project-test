<script setup>
import { useRouter } from 'vue-router'
import { logoutRequest } from '../api'
import { resetTrips } from '../stores/trips'

defineProps({ title: { type: String, default: 'Trip Expense' } })
const router = useRouter()

async function logout() {
  await logoutRequest()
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