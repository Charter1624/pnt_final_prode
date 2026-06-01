import { useCallback, useState } from 'react'
import { View, Text, ScrollView, Pressable, StyleSheet, ActivityIndicator } from 'react-native'
import { useFocusEffect, useRouter } from 'expo-router'
import { getPartidos } from '../api/partidos'

const FASES = [
  { key: 'dieciseisavos', label: '16avos' },
  { key: 'octavos', label: 'Octavos' },
  { key: 'cuartos', label: 'Cuartos' },
  { key: 'semifinal', label: 'Semis' },
  { key: 'tercer-puesto', label: '3er puesto' },
  { key: 'final', label: 'Final' },
]

function slotLabel(s) {
  if (!s) return 'A definir'
  if (/^[12][A-L]$/.test(s)) return `${s[0]}°${s[1]}`
  if (s.startsWith('3')) return '3°'
  if (s.startsWith('W')) return `Gana #${s.slice(1)}`
  if (s.startsWith('L')) return `Pierde #${s.slice(1)}`
  return s
}

function MiniPartido({ p }) {
  const router = useRouter()
  const local = p.equipoLocal?.nombre || slotLabel(p.slotLocal)
  const vis = p.equipoVisitante?.nombre || slotLabel(p.slotVisitante)
  const jugado = p.estado === 'jugado'
  const abierto = p.equipoLocal && p.equipoVisitante && !jugado && new Date(p.fecha).getTime() > Date.now()

  const card = (
    <View style={[styles.mini, !(p.equipoLocal && p.equipoVisitante) && styles.miniTenue]}>
      <Text style={[styles.miniTeam, !p.equipoLocal && styles.miniSlot]} numberOfLines={1}>{local}</Text>
      <Text style={styles.miniScore}>{jugado ? `${p.golesLocal} - ${p.golesVisitante}` : 'vs'}</Text>
      <Text style={[styles.miniTeam, !p.equipoVisitante && styles.miniSlot]} numberOfLines={1}>{vis}</Text>
    </View>
  )

  if (!abierto) return card
  return (
    <Pressable
      onPress={() => router.push({ pathname: '/partido/[id]', params: { id: p._id, local, visitante: vis } })}>
      {card}
    </Pressable>
  )
}

// Organigrama de eliminatorias: una columna por ronda (scroll horizontal hacia la final).
export default function Cuadro() {
  const [ko, setKo] = useState([])
  const [cargando, setCargando] = useState(true)

  const cargar = useCallback(async () => {
    try {
      const all = await getPartidos()
      setKo(all.filter((p) => p.fase !== 'grupos'))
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
    <ScrollView horizontal contentContainerStyle={styles.scroll} showsHorizontalScrollIndicator>
      {FASES.map((f) => {
        const ms = ko.filter((p) => p.fase === f.key).sort((a, b) => new Date(a.fecha) - new Date(b.fecha))
        if (!ms.length) return null
        return (
          <View key={f.key} style={styles.col}>
            <Text style={styles.colTitle}>{f.label}</Text>
            {ms.map((p) => (
              <MiniPartido key={p._id} p={p} />
            ))}
          </View>
        )
      })}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  scroll: { padding: 12, gap: 12 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  col: { width: 180, gap: 8 },
  colTitle: { fontSize: 14, fontWeight: '800', color: '#208AEF', marginBottom: 4, textAlign: 'center' },
  mini: { backgroundColor: '#fff', borderRadius: 10, padding: 10, borderWidth: 1, borderColor: '#eee' },
  miniTenue: { opacity: 0.7 },
  miniTeam: { fontSize: 13, fontWeight: '600' },
  miniSlot: { fontStyle: 'italic', color: '#999', fontWeight: '500' },
  miniScore: { fontSize: 12, color: '#208AEF', fontWeight: '800', textAlign: 'center', marginVertical: 2 },
})
