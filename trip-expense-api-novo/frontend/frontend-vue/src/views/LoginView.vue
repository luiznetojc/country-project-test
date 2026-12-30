<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { API_BASE_URL, errorMessage } from '../api'
import { setSession } from '../auth'

const router = useRouter()

const tab = ref('login')
const error = ref('')
const success = ref('')

const loginForm = ref({ email: '', password: '' })
const registerForm = ref({ name: '', email: '', password: '' })

function switchTab(newTab) {
  error.value = ''
  success.value = ''
  tab.value = newTab
}

async function submitLogin() {
  error.value = ''
  success.value = ''
  try {
    const response = await fetch(`${API_BASE_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(loginForm.value)
    })
    const data = await response.json()
    if (!response.ok) {
      error.value = errorMessage(data, 'Não foi possível entrar. Confira seu email e senha.')
      return
    }
    setSession(data.user, data.csrfToken)
    router.push('/')
  } catch {
    error.value = 'Não foi possível conectar à API. Verifique se o servidor está rodando.'
  }
}

async function submitRegister() {
  error.value = ''
  success.value = ''
  try {
    const response = await fetch(`${API_BASE_URL}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(registerForm.value)
    })
    const data = await response.json()
    if (!response.ok) {
      error.value = errorMessage(data, 'Não foi possível criar a conta.')
      return
    }
    registerForm.value = { name: '', email: '', password: '' }
    switchTab('login')
    success.value = 'Conta criada com sucesso! Agora é só entrar.'
  } catch {
    error.value = 'Não foi possível conectar à API. Verifique se o servidor está rodando.'
  }
}
</script>

<template>
  <div class="auth-page">
    <div class="auth-card">
      <h1>Trip Expense</h1>

      <div class="tabs">
        <button class="tab-button" :class="{ active: tab === 'login' }" @click="switchTab('login')">Entrar</button>
        <button class="tab-button" :class="{ active: tab === 'register' }" @click="switchTab('register')">Criar Conta</button>
      </div>

      <div v-if="error" class="error-message show">{{ error }}</div>
      <div v-if="success" class="success-message show">{{ success }}</div>

      <form v-if="tab === 'login'" class="auth-form active" @submit.prevent="submitLogin">
        <div class="form-group">
          <label for="login-email">Email</label>
          <input id="login-email" v-model="loginForm.email" type="email" required />
        </div>
        <div class="form-group">
          <label for="login-password">Senha</label>
          <input id="login-password" v-model="loginForm.password" type="password" required />
        </div>
        <button type="submit" class="btn-primary">Entrar</button>
      </form>

      <form v-else class="auth-form active" @submit.prevent="submitRegister">
        <div class="form-group">
          <label for="register-name">Nome</label>
          <input id="register-name" v-model="registerForm.name" type="text" required />
        </div>
        <div class="form-group">
          <label for="register-email">Email</label>
          <input id="register-email" v-model="registerForm.email" type="email" required />
        </div>
        <div class="form-group">
          <label for="register-password">Senha</label>
          <input id="register-password" v-model="registerForm.password" type="password" required minlength="6" />
        </div>
        <button type="submit" class="btn-primary">Criar Conta</button>
      </form>
    </div>
  </div>
</template>