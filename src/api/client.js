import AsyncStorage from '@react-native-async-storage/async-storage'
import { API_URL } from '../config/env'

// Capa única de acceso a la red (la "costura" del plan). Toda la app pega al
// backend por acá: una sola URL base + el token JWT que se adjunta solo.
// El día que cambie la URL o el manejo del token, se toca UN archivo.

const TOKEN_KEY = 'prode_token'

export async function getToken() {
  return AsyncStorage.getItem(TOKEN_KEY)
}
export async function setToken(token) {
  await AsyncStorage.setItem(TOKEN_KEY, token)
}
export async function clearToken() {
  await AsyncStorage.removeItem(TOKEN_KEY)
}

// fetch con JSON + token. Tira Error con el mensaje del backend si no es 2xx.
export async function api(path, { method = 'GET', body, auth = true } = {}) {
  const headers = { 'Content-Type': 'application/json' }
  if (auth) {
    const token = await getToken()
    if (token) headers.Authorization = `Bearer ${token}`
  }

  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  })

  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error(data.error || `Error ${res.status}`)
  }
  return data
}
