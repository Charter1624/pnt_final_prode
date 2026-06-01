import { useCallback, useState } from 'react'
import { View, Text, FlatList, StyleSheet, RefreshControl, ActivityIndicator } from 'react-native'
import { useFocusEffect } from 'expo-router'
import { getPartidos } from '../api/partidos'
import PartidoCard from './PartidoCard'

// Solo los próximos partidos a pronosticar: pendientes, con equipos definidos y
// fecha futura, ordenados por fecha (los primeros 20).
export default function ProximosPartidos() {
  const [items, setItems] = useState([])
  const [cargando, setCargando] = useState(true)

  const cargar = useCallback(async () => {
    try {
      const todos = await getPartidos()
      const ahora = Date.now()
      const prox = todos
        .filter(
          (p) =>
            p.estado === 'pendiente' &&
            p.equipoLocal &&
            p.equipoVisitante &&
            new Date(p.fecha).getTime() > ahora
        )
        .sort((a, b) => new Date(a.fecha) - new Date(b.fecha))
        .slice(0, 20)
      setItems(prox)
    } catch {
      // se muestra vacío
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
      data={items}
      keyExtractor={(p) => p._id}
      refreshControl={<RefreshControl refreshing={cargando} onRefresh={cargar} />}
      ListEmptyComponent={
        <Text style={styles.empty}>No hay próximos partidos con equipos definidos. Mirá la pestaña Grupos o Cuadro.</Text>
      }
      renderItem={({ item }) => <PartidoCard partido={item} />}
    />
  )
}

const styles = StyleSheet.create({
  list: { padding: 12, flexGrow: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  empty: { textAlign: 'center', color: '#888', marginTop: 40, paddingHorizontal: 20 },
})
