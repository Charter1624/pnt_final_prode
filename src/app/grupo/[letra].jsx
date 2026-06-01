import { useCallback, useState } from 'react'
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native'
import { Stack, useLocalSearchParams, useFocusEffect } from 'expo-router'
import { getEquipos } from '../../api/equipos'
import { getPartidos } from '../../api/partidos'
import { tablaDeGrupo } from '../../utils/standings'
import PartidoCard from '../../components/PartidoCard'
import Bandera from '../../components/Bandera'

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
                <Text style={styles.dato}>{r.gf - r.ga > 0 ? '+' : ''}{r.gf - r.ga}</Text>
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
  dato: { fontSize: 12, color: '#888', minWidth: 28, textAlign: 'right' },
  pts: { fontSize: 15, fontWeight: '800', color: '#208AEF', minWidth: 26, textAlign: 'right' },
})
