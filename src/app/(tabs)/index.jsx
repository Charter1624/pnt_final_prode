import { useCallback, useEffect, useState } from 'react'
import { View, Text, SectionList, StyleSheet, RefreshControl, ActivityIndicator } from 'react-native'
import { useFocusEffect } from 'expo-router'
import { getPartidos } from '../../api/partidos'
import PartidoCard from '../../components/PartidoCard'

// Agrupa los partidos por grupo (Grupo A..L) para SectionList; los que no tienen
// grupo (eliminatorias) van al final.
function armarSecciones(partidos) {
  const porGrupo = {}
  for (const p of partidos) {
    const g = p.equipoLocal?.grupo
    const titulo = g ? `Grupo ${g}` : 'Eliminatorias'
    if (!porGrupo[titulo]) porGrupo[titulo] = []
    porGrupo[titulo].push(p)
  }

  const ordenarPartidos = (a, b) => new Date(a.fecha) - new Date(b.fecha)
  const titulos = Object.keys(porGrupo).sort((a, b) => {
    if (a === 'Eliminatorias') return 1
    if (b === 'Eliminatorias') return -1
    return a.localeCompare(b)
  })

  return titulos.map((title) => ({ title, data: porGrupo[title].sort(ordenarPartidos) }))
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
  header: { fontSize: 16, fontWeight: '800', color: '#333', marginTop: 8, marginBottom: 8 },
  empty: { textAlign: 'center', color: '#888', marginTop: 40 },
})
