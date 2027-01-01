import { csrfToken, setSession, clearSession } from './auth'

export const API_BASE_URL = 'http://localhost:3000'

const SAFE_METHODS = ['GET', 'HEAD', 'OPTIONS']

let onUnauthorized = () => {}
export function setUnauthorizedHandler(fn) {
  onUnauthorized = fn
}

export async function apiFetch(path, options = {}) {
  const method = (options.method || 'GET').toUpperCase()
  const isFormData = options.body instanceof FormData
  const headers = { ...(isFormData ? {} : { 'Content-Type': 'application/json' }), ...options.headers }

  if (!SAFE_METHODS.includes(method) && csrfToken.value) {
    headers['X-CSRF-Token'] = csrfToken.value
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
    credentials: 'include'
  })

  if (response.status === 401) {
    clearSession()
    onUnauthorized()
    return null
  }
  return response
}

let sessionPromise = null

async function fetchSession() {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/me`, { credentials: 'include' })
    if (response.ok) {
      const data = await response.json()
      setSession(data.user, data.csrfToken)
    }
  } catch {
  }
}

export function ensureSession() {
  if (!sessionPromise) sessionPromise = fetchSession()
  return sessionPromise
}

export async function logoutRequest() {
  try {
    await fetch(`${API_BASE_URL}/auth/logout`, { method: 'POST', credentials: 'include' })
  } finally {
    clearSession()
  }
}

export function formatDate(isoDate) {
  return new Date(isoDate).toLocaleDateString('pt-BR', { timeZone: 'UTC' })
}

export function errorMessage(data, fallback) {
  const msg = Array.isArray(data?.message) ? data.message.join(', ') : data?.message
  return msg || fallback
}