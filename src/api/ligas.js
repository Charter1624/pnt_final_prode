import { api } from './client'

export const misLigas = () => api('/ligas/mias')
export const crearLiga = (nombre) => api('/ligas', { method: 'POST', body: { nombre } })
export const unirseLiga = (codigo) => api('/ligas/unirse', { method: 'POST', body: { codigo } })
export const rankingLiga = (id) => api(`/ligas/${id}/ranking`)
export const eliminarLiga = (id) => api(`/ligas/${id}`, { method: 'DELETE' })
