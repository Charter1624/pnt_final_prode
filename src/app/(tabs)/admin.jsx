import { useCallback, useEffect, useState } from 'react'
import { View, Text, TextInput, Pressable, FlatList, StyleSheet, Alert, RefreshControl } from 'react-native'
import { getPartidos, cargarResultado } from '../../api/partidos'

// Fila para cargar el resultado de un partido (solo admin).
function FilaResultado({ partido, onCargado }) {
  const [gl, setGl] = useState(partido.golesLocal != null ? String(partido.golesLocal) : '')
  const [gv, setGv] = useState(partido.golesVisitante != null ? String(partido.golesVisitante) : '')
  const [cargando, setCargando] = useState(false)

  const guardar = async () => {
    const a = parseInt(gl, 10)
    const b = parseInt(gv, 10)
    if (Number.isNaN(a) || Number.isNaN(b) || a < 0 || b < 0) {
      return Alert.alert('Marcador inválido', 'Poné goles válidos (0 o más)')
    }
    setCargando(true)
    try {
      await cargarResultado(partido._id, a, b)
      Alert.alert('Listo', 'Resultado cargado y puntos recalculados')
      onCargado()
    } catch (e) {
      Alert.alert('Error', e.message)
    } finally {
      setCargando(false)
    }
  }

  return (
    <View style={styles.fila}>
      <Text style={styles.match}>
        {partido.equipoLocal?.nombre} vs {partido.equipoVisitante?.nombre} {partido.estado === 'jugado' ? '✓' : ''}
      </Text>
      <View style={styles.row}>
        <TextInput style={styles.in} keyboardType="number-pad" value={gl} onChangeText={setGl} placeholder="L" />
        <TextInput style={styles.in} keyboardType="number-pad" value={gv} onChangeText={setGv} placeholder="V" />
        <Pressable style={[styles.b, cargando && { opacity: 0.6 }]} onPress={guardar} disabled={cargando}>
          <Text style={styles.bt}>{cargando ? '…' : 'Cargar'}</Text>
        </Pressable>
      </View>
    </View>
  )
}

export default function Admin() {
  const [partidos, setPartidos] = useState([])
  const [cargando, setCargando] = useState(true)

  const cargar = useCallback(async () => {
    try {
      setPartidos(await getPartidos())
    } finally {
      setCargando(false)
    }
  }, [])

  useEffect(() => {
    cargar()
  }, [cargar])

  return (
    <FlatList
      contentContainerStyle={styles.list}
      data={partidos}
      keyExtractor={(p) => p._id}
      refreshControl={<RefreshControl refreshing={cargando} onRefresh={cargar} />}
      ListHeaderComponent={<Text style={styles.h}>Cargar resultados de los partidos</Text>}
      renderItem={({ item }) => <FilaResultado partido={item} onCargado={cargar} />}
    />
  )
}

const styles = StyleSheet.create({
  list: { padding: 12, backgroundColor: '#f5f5f5', flexGrow: 1 },
  h: { fontSize: 16, fontWeight: '800', marginBottom: 10 },
  fila: { backgroundColor: '#fff', borderRadius: 12, padding: 12, marginBottom: 10, borderWidth: 1, borderColor: '#eee' },
  match: { fontSize: 14, fontWeight: '600', marginBottom: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  in: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 8, width: 56, textAlign: 'center', fontSize: 16 },
  b: { backgroundColor: '#208AEF', borderRadius: 8, paddingVertical: 10, paddingHorizontal: 18 },
  bt: { color: '#fff', fontWeight: '700' },
})
