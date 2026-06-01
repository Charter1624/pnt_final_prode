import { useCallback, useState } from 'react'
import { View, Text, FlatList, Pressable, StyleSheet, ActivityIndicator } from 'react-native'
import { useFocusEffect, useRouter } from 'expo-router'
import { getEquipos } from '../api/equipos'
import Bandera from './Bandera'

// Los 12 grupos como NODOS (tarjetas con sus 4 equipos). Tocás uno → grupo/[letra].
export default function GruposGrid() {
  const router = useRouter()
  const [grupos, setGrupos] = useState([])
  const [cargando, setCargando] = useState(true)

  const cargar = useCallback(async () => {
    try {
      const equipos = await getEquipos()
      const map = {}
      for (const e of equipos) {
        if (!map[e.grupo]) map[e.grupo] = []
        map[e.grupo].push(e)
      }
      setGrupos(Object.keys(map).sort().map((g) => ({ grupo: g, equipos: map[g] })))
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
          {item.equipos.map((e) => (
            <View key={e._id} style={styles.teamRow}>
              <Bandera codigo={e.codigoPais} size={18} />
              <Text style={styles.teamName} numberOfLines={1}>{e.nombre}</Text>
            </View>
          ))}
          <Text style={styles.ver}>Ver partidos ›</Text>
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
  teamRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 5 },
  teamName: { fontSize: 13, flexShrink: 1 },
  ver: { fontSize: 12, color: '#888', marginTop: 4, textAlign: 'right' },
})
