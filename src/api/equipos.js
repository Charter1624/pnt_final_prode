import { api } from './client'

export const getEquipos = (grupo) => api(`/equipos${grupo ? `?grupo=${grupo}` : ''}`)
export const crearEquipo = (data) => api('/equipos', { method: 'POST', body: data })
