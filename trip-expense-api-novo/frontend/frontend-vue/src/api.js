import { getToken, clearToken } from './auth'

export const API_BASE_URL = 'http://localhost:3000'

let onUnauthorized = () => {}
export function setUnauthorizedHandler(fn) {
  onUnauthorized = fn
}

export async function apiFetch(path, options = {}) {
  const token = getToken()
  const headers = { 'Content-Type': 'application/json', ...options.headers }
  if (token) headers['Authorization'] = `Bearer ${token}`

  const response = await fetch(`${API_BASE_URL}${path}`, { ...options, headers })

  if (response.status === 401) {
    clearToken()
    onUnauthorized()
    return null
  }
  return response
}

export function formatDate(isoDate) {
  return new Date(isoDate).toLocaleDateString('pt-BR', { timeZone: 'UTC' })
}

export function errorMessage(data, fallback) {
  const msg = Array.isArray(data?.message) ? data.message.join(', ') : data?.message
  return msg || fallback
}