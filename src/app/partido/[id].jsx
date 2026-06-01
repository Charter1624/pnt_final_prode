import { useEffect, useState } from 'react'
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native'
import { Stack, useLocalSearchParams, useRouter } from 'expo-router'
import { guardarPronostico, misPronosticos } from '../../api/pronosticos'

export default function PartidoDetalle() {
  const { id, local, visitante } = useLocalSearchParams()
  const router = useRouter()
  const [gl, setGl] = useState('')
  const [gv, setGv] = useState('')
  const [cargando, setCargando] = useState(false)

  // Si ya había un pronóstico para este partido, lo prellena.
  useEffect(() => {
    ;(async () => {
      try {
        const mios = await misPronosticos()
        const p = mios.find((x) => x.partidoId?._id === id)
        if (p) {
          setGl(String(p.golesLocal))
          setGv(String(p.golesVisitante))
        }
      } catch {
        // sin pronóstico previo, no pasa nada
      }
    })()
  }, [id])

  const onSubmit = async () => {
    const a = parseInt(gl, 10)
    const b = parseInt(gv, 10)
    if (Number.isNaN(a) || Number.isNaN(b) || a < 0 || b < 0) {
      return Alert.alert('Marcador inválido', 'Poné goles válidos (0 o más)')
    }
    setCargando(true)
    try {
      await guardarPronostico(id, a, b)
      // Vuelve a la lista para seguir cargando pronósticos (la lista se refresca sola).
      router.back()
    } catch (e) {
      Alert.alert('Error', e.message)
    } finally {
      setCargando(false)
    }
  }

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: true, title: 'Tu pronóstico' }} />
      <Text style={styles.match}>{local} vs {visitante}</Text>

      <View style={styles.inputs}>
        <View style={styles.col}>
          <Text style={styles.lbl} numberOfLines={1}>{local}</Text>
          <TextInput style={styles.input} keyboardType="number-pad" value={gl} onChangeText={setGl} placeholder="0" />
        </View>
        <Text style={styles.dash}>-</Text>
        <View style={styles.col}>
          <Text style={styles.lbl} numberOfLines={1}>{visitante}</Text>
          <TextInput style={styles.input} keyboardType="number-pad" value={gv} onChangeText={setGv} placeholder="0" />
        </View>
      </View>

      <Pressable style={[styles.btn, cargando && { opacity: 0.6 }]} onPress={onSubmit} disabled={cargando}>
        <Text style={styles.btnText}>{cargando ? 'Guardando…' : 'Guardar y volver'}</Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#fff', gap: 20 },
  match: { fontSize: 20, fontWeight: '800', textAlign: 'center', marginTop: 12 },
  inputs: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center', gap: 12 },
  col: { alignItems: 'center', flex: 1, gap: 6 },
  lbl: { fontSize: 13, color: '#666', fontWeight: '600' },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 10, paddingVertical: 14, fontSize: 28, fontWeight: '800', textAlign: 'center', width: '100%' },
  dash: { fontSize: 28, fontWeight: '800', paddingBottom: 12 },
  btn: { backgroundColor: '#208AEF', borderRadius: 10, paddingVertical: 14, alignItems: 'center' },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
})
