import { useCallback, useState } from 'react'
import { View, Text, FlatList, Pressable, StyleSheet, ActivityIndicator } from 'react-native'
import { useFocusEffect, useRouter } from 'expo-router'
import { getEquipos } from '../api/equipos'
import { getPartidos } from '../api/partidos'
import { tablaDeGrupo } from '../utils/standings'
import Bandera from './Bandera'

// Los 12 grupos como NODOS, con mini-tabla (posición + puntos) y progreso (jugados).
export default function GruposGrid() {
  const router = useRouter()
  const [grupos, setGrupos] = useState([])
  const [cargando, setCargando] = useState(true)

  const cargar = useCallback(async () => {
    try {
      const [equipos, todos] = await Promise.all([getEquipos(), getPartidos()])
      const porGrupo = {}
      for (const e of equipos) {
        if (!porGrupo[e.grupo]) porGrupo[e.grupo] = { equipos: [], partidos: [] }
        porGrupo[e.grupo].equipos.push(e)
      }
      for (const p of todos) {
        if (p.fase !== 'grupos') continue
        const g = p.equipoLocal?.grupo
        if (porGrupo[g]) porGrupo[g].partidos.push(p)
      }
      setGrupos(
        Object.keys(porGrupo)
          .sort()
          .map((g) => ({
            grupo: g,
            tabla: tablaDeGrupo(porGrupo[g].equipos, porGrupo[g].partidos),
            jugados: porGrupo[g].partidos.filter((p) => p.estado === 'jugado').length,
            total: porGrupo[g].partidos.length,
          }))
      )
    } catch {
      // vacío
    } finally {
      setCargando(false)
    }
  }, [])

  useFocusEffect(
    useCallback(() => {
      cargar()
    }, [cargar])
  )

  if (cargando) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    )
  }

  return (
    <FlatList
      contentContainerStyle={styles.list}
      data={grupos}
      keyExtractor={(g) => g.grupo}
      numColumns={2}
      columnWrapperStyle={styles.fila}
      renderItem={({ item }) => (
        <Pressable style={styles.node} onPress={() => router.push(`/grupo/${item.grupo}`)}>
          <Text style={styles.nodeTitle}>Grupo {item.grupo}</Text>
          {item.tabla.map((r, i) => (
            <View key={r.equipo._id} style={styles.teamRow}>
              <Text style={[styles.posMini, i < 2 && styles.clasif]}>{i + 1}</Text>
              <Bandera codigo={r.equipo.codigoPais} size={16} />
              <Text style={styles.teamName} numberOfLines={1}>{r.equipo.nombre}</Text>
              <Text style={styles.teamPts}>{r.pts}</Text>
            </View>
          ))}
          <Text style={styles.foot}>{item.jugados}/{item.total} jugados · ver ›</Text>
        </Pressable>
      )}
    />
  )
}

const styles = StyleSheet.create({
  list: { padding: 12 },
  fila: { gap: 10 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  node: { flex: 1, backgroundColor: '#fff', borderRadius: 12, padding: 12, marginBottom: 10, borderWidth: 1, borderColor: '#eee' },
  nodeTitle: { fontSize: 15, fontWeight: '800', marginBottom: 8, color: '#208AEF' },
  teamRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginBottom: 5 },
  posMini: { width: 16, fontSize: 12, fontWeight: '700', color: '#bbb', textAlign: 'center' },
  clasif: { color: '#1ca65a' },
  teamName: { fontSize: 12, flexShrink: 1, flex: 1 },
  teamPts: { fontSize: 13, fontWeight: '800', color: '#333', minWidth: 16, textAlign: 'right' },
  foot: { fontSize: 11, color: '#888', marginTop: 4, textAlign: 'right' },
})
