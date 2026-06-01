import { api } from './client'

export const guardarPronostico = (partidoId, golesLocal, golesVisitante) =>
  api('/pronosticos', { method: 'POST', body: { partidoId, golesLocal, golesVisitante } })

export const misPronosticos = () => api('/pronosticos/mios')

export const borrarPronostico = (id) => api(`/pronosticos/${id}`, { method: 'DELETE' })
