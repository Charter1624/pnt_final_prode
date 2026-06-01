import { useCallback, useEffect, useState } from 'react'
import { View, Text, Pressable, FlatList, StyleSheet, RefreshControl, ActivityIndicator, Alert } from 'react-native'
import { useFocusEffect, useRouter } from 'expo-router'
import { misPronosticos, borrarPronostico } from '../../api/pronosticos'

function puntosTxt(p) {
  if (p.puntos == null) return 'pendiente'
  return `${p.puntos} pts`
}

export default function MisPronosticos() {
  const router = useRouter()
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

  const editar = (pa) => {
    router.push({
      pathname: '/partido/[id]',
      params: { id: pa._id, local: pa.equipoLocal?.nombre ?? '', visitante: pa.equipoVisitante?.nombre ?? '' },
    })
  }

  const borrar = (item) => {
    Alert.alert('Borrar pronóstico', '¿Seguro que querés borrarlo?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Borrar',
        style: 'destructive',
        onPress: async () => {
          try {
            await borrarPronostico(item._id)
            cargar()
          } catch (e) {
            Alert.alert('Error', e.message)
          }
        },
      },
    ])
  }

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
        const abierto = pa.estado === 'pendiente' && new Date(pa.fecha) > new Date()
        return (
          <View style={styles.card}>
            <Text style={styles.match}>
              {pa.equipoLocal?.nombre} vs {pa.equipoVisitante?.nombre}
            </Text>
            <View style={styles.row}>
              <Text style={styles.apuesta}>Tu pronóstico: {item.golesLocal} - {item.golesVisitante}</Text>
              <Text style={[styles.pts, item.puntos === 3 && styles.pts3]}>{puntosTxt(item)}</Text>
            </View>

            {abierto && (
              <View style={styles.actions}>
                <Pressable style={[styles.btn, styles.editar]} onPress={() => editar(pa)}>
                  <Text style={styles.btnTxt}>✏️ Editar</Text>
                </Pressable>
                <Pressable style={[styles.btn, styles.borrar]} onPress={() => borrar(item)}>
                  <Text style={[styles.btnTxt, styles.borrarTxt]}>🗑️ Borrar</Text>
                </Pressable>
              </View>
            )}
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
  actions: { flexDirection: 'row', gap: 10, marginTop: 12 },
  btn: { flex: 1, borderRadius: 8, paddingVertical: 9, alignItems: 'center', borderWidth: 1 },
  editar: { borderColor: '#208AEF', backgroundColor: '#eaf3ff' },
  borrar: { borderColor: '#e23b3b', backgroundColor: '#fdeaea' },
  btnTxt: { fontWeight: '700', color: '#208AEF' },
  borrarTxt: { color: '#e23b3b' },
})
