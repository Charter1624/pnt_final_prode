import { useCallback, useEffect, useState } from 'react'
import { View, Text, FlatList, StyleSheet, RefreshControl, ActivityIndicator } from 'react-native'
import { useFocusEffect } from 'expo-router'
import { misPronosticos } from '../../api/pronosticos'

function puntosTxt(p) {
  if (p.puntos == null) return 'pendiente'
  return `${p.puntos} pts`
}

export default function MisPronosticos() {
  const [items, setItems] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  const cargar = useCallback(async () => {
    setError(null)
    try {
      setItems(await misPronosticos())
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
    <FlatList
      contentContainerStyle={styles.list}
      data={items}
      keyExtractor={(p) => p._id}
      refreshControl={<RefreshControl refreshing={cargando} onRefresh={cargar} />}
      ListEmptyComponent={
        <Text style={styles.empty}>{error ? `Error: ${error}` : 'Todavía no cargaste pronósticos'}</Text>
      }
      renderItem={({ item }) => {
        const pa = item.partidoId || {}
        return (
          <View style={styles.card}>
            <Text style={styles.match}>
              {pa.equipoLocal?.nombre} vs {pa.equipoVisitante?.nombre}
            </Text>
            <View style={styles.row}>
              <Text style={styles.apuesta}>Tu pronóstico: {item.golesLocal} - {item.golesVisitante}</Text>
              <Text style={[styles.pts, item.puntos === 3 && styles.pts3]}>{puntosTxt(item)}</Text>
            </View>
          </View>
        )
      }}
    />
  )
}

const styles = StyleSheet.create({
  list: { padding: 12, backgroundColor: '#f5f5f5', flexGrow: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  empty: { textAlign: 'center', color: '#888', marginTop: 40 },
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: '#eee' },
  match: { fontSize: 15, fontWeight: '700' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 },
  apuesta: { color: '#555' },
  pts: { fontWeight: '800', color: '#888' },
  pts3: { color: '#1ca65a' },
})
