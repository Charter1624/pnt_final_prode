import { useCallback, useEffect, useState } from 'react'
import { View, Text, SectionList, StyleSheet, RefreshControl, ActivityIndicator } from 'react-native'
import { useFocusEffect } from 'expo-router'
import { getPartidos } from '../../api/partidos'
import PartidoCard from '../../components/PartidoCard'

const FASE_LABEL = {
  dieciseisavos: '16avos de final',
  octavos: 'Octavos de final',
  cuartos: 'Cuartos de final',
  semifinal: 'Semifinal',
  'tercer-puesto': '3er puesto',
  final: 'Final',
}
const ORDEN_FASE = ['dieciseisavos', 'octavos', 'cuartos', 'semifinal', 'tercer-puesto', 'final']

// Secciones: primero los grupos (A..L), después las fases de eliminatorias en orden.
function armarSecciones(partidos) {
  const map = {}
  for (const p of partidos) {
    let titulo
    let orden
    if (p.fase === 'grupos') {
      const g = p.equipoLocal?.grupo ?? '?'
      titulo = `Grupo ${g}`
      orden = '0' + g
    } else {
      titulo = FASE_LABEL[p.fase] || p.fase
      orden = '1' + ORDEN_FASE.indexOf(p.fase)
    }
    if (!map[titulo]) map[titulo] = { orden, data: [] }
    map[titulo].data.push(p)
  }

  return Object.entries(map)
    .sort((a, b) => (a[1].orden < b[1].orden ? -1 : a[1].orden > b[1].orden ? 1 : 0))
    .map(([title, v]) => ({
      title,
      data: v.data.sort((x, y) => new Date(x.fecha) - new Date(y.fecha)),
    }))
}

export default function Partidos() {
  const [secciones, setSecciones] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  const cargar = useCallback(async () => {
    setError(null)
    try {
      setSecciones(armarSecciones(await getPartidos()))
    } catch (e) {
      setError(e.message)
    } finally {
      setCargando(false)
    }
  }, [])

  useEffect(() => {
    cargar()
  }, [cargar])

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
    <SectionList
      contentContainerStyle={styles.list}
      sections={secciones}
      keyExtractor={(p) => p._id}
      refreshControl={<RefreshControl refreshing={cargando} onRefresh={cargar} />}
      renderSectionHeader={({ section }) => <Text style={styles.header}>{section.title}</Text>}
      renderItem={({ item }) => <PartidoCard partido={item} />}
      ListEmptyComponent={
        <Text style={styles.empty}>{error ? `Error: ${error}` : 'No hay partidos todavía'}</Text>
      }
      stickySectionHeadersEnabled={false}
    />
  )
}

const styles = StyleSheet.create({
  list: { padding: 12, backgroundColor: '#f5f5f5', flexGrow: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { fontSize: 16, fontWeight: '800', color: '#333', marginTop: 12, marginBottom: 8 },
  empty: { textAlign: 'center', color: '#888', marginTop: 40 },
})
