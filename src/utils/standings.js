// Posiciones de un grupo a partir de sus equipos y sus partidos jugados.
// Orden: puntos, diferencia de gol, goles a favor, nombre (determinístico).
export function tablaDeGrupo(equipos, partidos) {
  const stats = {}
  equipos.forEach((e) => (stats[e._id] = { equipo: e, pj: 0, pts: 0, gf: 0, ga: 0 }))

  for (const p of partidos) {
    if (p.estado !== 'jugado') continue
    const L = stats[p.equipoLocal?._id]
    const V = stats[p.equipoVisitante?._id]
    if (!L || !V) continue
    L.pj++; V.pj++
    L.gf += p.golesLocal; L.ga += p.golesVisitante
    V.gf += p.golesVisitante; V.ga += p.golesLocal
    if (p.golesLocal > p.golesVisitante) L.pts += 3
    else if (p.golesLocal < p.golesVisitante) V.pts += 3
    else { L.pts++; V.pts++ }
  }

  return Object.values(stats).sort(
    (a, b) =>
      b.pts - a.pts ||
      (b.gf - b.ga) - (a.gf - a.ga) ||
      b.gf - a.gf ||
      a.equipo.nombre.localeCompare(b.equipo.nombre)
  )
}
