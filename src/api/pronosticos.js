import { api } from './client'

export const guardarPronostico = (partidoId, golesLocal, golesVisitante) =>
  api('/pronosticos', { method: 'POST', body: { partidoId, golesLocal, golesVisitante } })

export const misPronosticos = () => api('/pronosticos/mios')
