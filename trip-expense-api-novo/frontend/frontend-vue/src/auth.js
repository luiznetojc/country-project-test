import { ref, computed } from 'vue'


export const user = ref(null)
export const csrfToken = ref(null)

export const isLoggedIn = computed(() => !!user.value)

export function setSession(newUser, newCsrfToken) {
  user.value = newUser
  csrfToken.value = newCsrfToken
}

export function clearSession() {
  user.value = null
  csrfToken.value = null
}

localStorage.removeItem('token')