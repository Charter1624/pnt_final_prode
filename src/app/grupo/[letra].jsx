import { useCallback, useState } from 'react'
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native'
import { Stack, useLocalSearchParams, useFocusEffect } from 'expo-router'
import { getEquipos } from '../../api/equipos'
import { getPartidos } from '../../api/partidos'
import PartidoCard from '../../components/PartidoCard'
import Bandera from '../../components/Bandera'

// Posiciones del grupo, calculadas con los partidos ya jugados.
function tablaDeGrupo(equipos, partidos) {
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
    (a, b) => b.pts - a.pts || b.gf - b.ga - (a.gf - a.ga) || b.gf - a.gf || a.equipo.nombre.localeCompare(b.equipo.nombre)
  )
}

export default function GrupoDetalle() {
  const { letra } = useLocalSearchParams()
  const [data, setData] = useState(null)
  const [cargando, setCargando] = useState(true)

  const cargar = useCallback(async () => {
    try {
      const [equipos, todos] = await Promise.all([getEquipos(letra), getPartidos()])
      const partidos = todos
        .filter((p) => p.fase === 'grupos' && p.equipoLocal?.grupo === letra)
        .sort((a, b) => new Date(a.fecha) - new Date(b.fecha))
      setData({ partidos, tabla: tablaDeGrupo(equipos, partidos) })
    } catch {
      // vacío
    } finally {
      setCargando(false)
    }
  }, [letra])

  useFocusEffect(
    useCallback(() => {
      cargar()
    }, [cargar])
  )

  if (cargando || !data) {
    return (
      <View style={styles.center}>
        <Stack.Screen options={{ headerShown: true, title: `Grupo ${letra}` }} />
        <ActivityIndicator size="large" />
      </View>
    )
  }

  return (
    <FlatList
      style={{ backgroundColor: '#f5f5f5' }}
      contentContainerStyle={styles.list}
      data={data.partidos}
      keyExtractor={(p) => p._id}
      ListHeaderComponent={
        <View>
          <Stack.Screen options={{ headerShown: true, title: `Grupo ${letra}` }} />
          <Text style={styles.h}>Posiciones</Text>
          <View style={styles.tabla}>
            {data.tabla.map((r, i) => (
              <View key={r.equipo._id} style={[styles.fila, i < 2 && styles.clasifica]}>
                <Text style={styles.pos}>{i + 1}</Text>
                <Bandera codigo={r.equipo.codigoPais} size={20} />
                <Text style={styles.eqNom} numberOfLines={1}>{r.equipo.nombre}</Text>
                <Text style={styles.dato}>{r.pj} PJ</Text>
                <Text style={styles.pts}>{r.pts}</Text>
              </View>
            ))}
          </View>
          <Text style={styles.h}>Partidos</Text>
        </View>
      }
      renderItem={({ item }) => <PartidoCard partido={item} />}
    />
  )
}

const styles = StyleSheet.create({
  list: { padding: 12 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  h: { fontSize: 16, fontWeight: '800', marginTop: 8, marginBottom: 8 },
  tabla: { backgroundColor: '#fff', borderRadius: 12, padding: 6, borderWidth: 1, borderColor: '#eee' },
  fila: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 8, paddingHorizontal: 6, borderRadius: 8 },
  clasifica: { backgroundColor: '#eaf7ee' },
  pos: { width: 20, fontWeight: '800', color: '#555' },
  eqNom: { flex: 1, fontSize: 14, fontWeight: '600' },
  dato: { fontSize: 12, color: '#888' },
  pts: { fontSize: 15, fontWeight: '800', color: '#208AEF', minWidth: 26, textAlign: 'right' },
})
