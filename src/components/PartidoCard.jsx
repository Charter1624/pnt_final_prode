import { View, Text, Pressable, StyleSheet } from 'react-native'
import { useRouter } from 'expo-router'
import Bandera from './Bandera'

// Etiqueta legible para un slot de eliminatoria todavía sin resolver.
function slotLabel(s) {
  if (!s) return 'A definir'
  if (/^[12][A-L]$/.test(s)) return `${s[0]}° Grupo ${s[1]}`
  if (s.startsWith('3')) return '3° (mejor tercero)'
  if (s.startsWith('W')) return `Ganador #${s.slice(1)}`
  if (s.startsWith('L')) return `Perdedor #${s.slice(1)}`
  return s
}

export default function PartidoCard({ partido }) {
  const router = useRouter()
  const { equipoLocal, equipoVisitante, estado, golesLocal, golesVisitante, fecha, slotLocal, slotVisitante } = partido

  const tieneEquipos = !!(equipoLocal && equipoVisitante)
  const jugado = estado === 'jugado'
  const cerrado = !jugado && new Date(fecha).getTime() <= Date.now()
  const abierto = tieneEquipos && !jugado && !cerrado

  const nombreLocal = equipoLocal?.nombre || slotLabel(slotLocal)
  const nombreVis = equipoVisitante?.nombre || slotLabel(slotVisitante)

  const fechaTxt = new Date(fecha).toLocaleString('es-AR', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
  const meta = !tieneEquipos
    ? `${fechaTxt} · a definir`
    : jugado
      ? 'Finalizado'
      : cerrado
        ? '🔒 Cerrado'
        : `${fechaTxt} · tocá para pronosticar`

  const contenido = (
    <View style={[styles.card, (cerrado || !tieneEquipos) && styles.cardTenue]}>
      <View style={styles.row}>
        <View style={styles.team}>
          <Bandera codigo={equipoLocal?.codigoPais} />
          <Text style={[styles.name, !equipoLocal && styles.slot]} numberOfLines={1}>{nombreLocal}</Text>
        </View>

        <Text style={styles.score}>{jugado ? `${golesLocal} - ${golesVisitante}` : 'vs'}</Text>

        <View style={[styles.team, styles.teamRight]}>
          <Text style={[styles.name, styles.nameRight, !equipoVisitante && styles.slot]} numberOfLines={1}>{nombreVis}</Text>
          <Bandera codigo={equipoVisitante?.codigoPais} />
        </View>
      </View>
      <Text style={[styles.meta, cerrado && styles.metaCerrado]}>{meta}</Text>
    </View>
  )

  if (!abierto) return contenido
  return (
    <Pressable
      onPress={() =>
        router.push({
          pathname: '/partido/[id]',
          params: { id: partido._id, local: nombreLocal, visitante: nombreVis },
        })
      }>
      {contenido}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: '#eee' },
  cardTenue: { opacity: 0.6 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  team: { flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 },
  teamRight: { justifyContent: 'flex-end' },
  name: { fontSize: 15, fontWeight: '600', flexShrink: 1 },
  nameRight: { textAlign: 'right' },
  slot: { fontStyle: 'italic', color: '#999', fontWeight: '500' },
  score: { fontSize: 16, fontWeight: '800', paddingHorizontal: 10, color: '#208AEF' },
  meta: { fontSize: 12, color: '#888', marginTop: 8 },
  metaCerrado: { color: '#b00', fontWeight: '600' },
})
