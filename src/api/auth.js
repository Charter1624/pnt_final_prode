import { api, setToken, clearToken } from './client'

// Llamadas de autenticación. Guardan/borran el token vía la capa client.

export async function login(email, password) {
  const data = await api('/auth/login', {
    method: 'POST',
    body: { email, password },
    auth: false,
  })
  await setToken(data.token)
  return data.user
}

export async function register(name, email, password) {
  const data = await api('/auth/register', {
    method: 'POST',
    body: { name, email, password },
    auth: false,
  })
  await setToken(data.token)
  return data.user
}

export async function me() {
  return api('/auth/me')
}

export async function logout() {
  await clearToken()
}
