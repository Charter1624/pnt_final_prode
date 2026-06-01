import { View, Text, StyleSheet } from 'react-native'

export default function RankingRow({ pos, jugador }) {
  const medalla = pos === 1 ? '🥇' : pos === 2 ? '🥈' : pos === 3 ? '🥉' : `${pos}.`
  return (
    <View style={styles.row}>
      <Text style={styles.pos}>{medalla}</Text>
      <Text style={styles.name} numberOfLines={1}>{jugador.name}</Text>
      <Text style={styles.exactos}>{jugador.exactos ?? 0} exactos</Text>
      <Text style={styles.pts}>{jugador.puntos ?? 0} pts</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 10, padding: 14, marginBottom: 8, borderWidth: 1, borderColor: '#eee', gap: 10 },
  pos: { width: 32, fontSize: 16, fontWeight: '800' },
  name: { flex: 1, fontSize: 15, fontWeight: '600' },
  exactos: { fontSize: 12, color: '#888' },
  pts: { fontSize: 15, fontWeight: '800', color: '#208AEF', minWidth: 56, textAlign: 'right' },
})
