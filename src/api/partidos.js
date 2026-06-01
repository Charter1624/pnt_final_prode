import { api } from './client'

export const getPartidos = (estado) => api(`/partidos${estado ? `?estado=${estado}` : ''}`)
export const crearPartido = (data) => api('/partidos', { method: 'POST', body: data })
export const cargarResultado = (id, golesLocal, golesVisitante) =>
  api(`/partidos/${id}/resultado`, { method: 'PUT', body: { golesLocal, golesVisitante } })
