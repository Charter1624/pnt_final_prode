import { View, Text, Pressable, StyleSheet } from 'react-native'
import { useRouter } from 'expo-router'
import Bandera from './Bandera'

export default function PartidoCard({ partido }) {
  const router = useRouter()
  const { equipoLocal, equipoVisitante, estado, golesLocal, golesVisitante, fecha } = partido

  const jugado = estado === 'jugado'
  // Pendiente pero cuya fecha ya pasó: cerrado para pronosticar (anti-manipulación).
  const cerrado = !jugado && new Date(fecha).getTime() <= Date.now()
  const abierto = !jugado && !cerrado

  const fechaTxt = new Date(fecha).toLocaleString('es-AR', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })

  const meta = jugado ? 'Finalizado' : cerrado ? '🔒 Cerrado' : `${fechaTxt} · tocá para pronosticar`

  const contenido = (
    <View style={[styles.card, cerrado && styles.cardCerrado]}>
      <View style={styles.row}>
        <View style={styles.team}>
          <Bandera codigo={equipoLocal?.codigoPais} />
          <Text style={styles.name} numberOfLines={1}>{equipoLocal?.nombre}</Text>
        </View>

        <Text style={styles.score}>{jugado ? `${golesLocal} - ${golesVisitante}` : 'vs'}</Text>

        <View style={[styles.team, styles.teamRight]}>
          <Text style={[styles.name, styles.nameRight]} numberOfLines={1}>{equipoVisitante?.nombre}</Text>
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
          params: { id: partido._id, local: equipoLocal?.nombre ?? '', visitante: equipoVisitante?.nombre ?? '' },
        })
      }>
      {contenido}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: '#eee' },
  cardCerrado: { opacity: 0.6 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  team: { flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 },
  teamRight: { justifyContent: 'flex-end' },
  name: { fontSize: 15, fontWeight: '600', flexShrink: 1 },
  nameRight: { textAlign: 'right' },
  score: { fontSize: 16, fontWeight: '800', paddingHorizontal: 10, color: '#208AEF' },
  meta: { fontSize: 12, color: '#888', marginTop: 8 },
  metaCerrado: { color: '#b00', fontWeight: '600' },
})
