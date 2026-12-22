import { ref, computed } from 'vue'

const token = ref(localStorage.getItem('token'))

export const isLoggedIn = computed(() => !!token.value)

export function getToken() {
  return token.value
}

export function saveToken(newToken) {
  token.value = newToken
  localStorage.setItem('token', newToken)
}

export function clearToken() {
  token.value = null
  localStorage.removeItem('token')
}

export function parseJwt(jwt) {
  try {
    const payloadBase64 = jwt.split('.')[1]
    const decoded = atob(payloadBase64.replace(/-/g, '+').replace(/_/g, '/'))
    return JSON.parse(decoded)
  } catch {
    return null
  }
}