import { createContext, useContext, useEffect, useState } from 'react'
import * as authApi from '../api/auth'
import { getToken } from '../api/client'

// Estado de sesión global. Guarda el token (vía client) y el usuario.
// Al arrancar rehidrata la sesión: si hay token, pide /auth/me.

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    ;(async () => {
      try {
        const token = await getToken()
        if (token) setUser(await authApi.me())
      } catch {
        // token inválido o expirado -> arrancamos sin sesión
      } finally {
        setCargando(false)
      }
    })()
  }, [])

  const login = async (email, password) => setUser(await authApi.login(email, password))
  const register = async (name, email, password) => setUser(await authApi.register(name, email, password))
  const logout = async () => {
    await authApi.logout()
    setUser(null)
  }
  const actualizarFoto = async (profilePic) => setUser(await authApi.actualizarPerfil(profilePic))

  return (
    <AuthContext.Provider value={{ user, cargando, login, register, logout, actualizarFoto }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
