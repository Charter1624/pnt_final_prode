import { useCallback, useState } from 'react'
import { View, Text, FlatList, StyleSheet, ActivityIndicator, Pressable, Share, Alert } from 'react-native'
import { Stack, useLocalSearchParams, useFocusEffect, useRouter } from 'expo-router'
import { rankingLiga, eliminarLiga } from '../../api/ligas'
import RankingRow from '../../components/RankingRow'

export default function LigaDetalle() {
  const { id } = useLocalSearchParams()
  const router = useRouter()
  const [data, setData] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  const cargar = useCallback(async () => {
    setError(null)
    try {
      setData(await rankingLiga(id))
    } catch (e) {
      setError(e.message)
    } finally {
      setCargando(false)
    }
  }, [id])

  useFocusEffect(
    useCallback(() => {
      cargar()
    }, [cargar])
  )

  if (cargando) {
    return (
      <View style={styles.center}>
        <Stack.Screen options={{ headerShown: true, title: 'Liga' }} />
        <ActivityIndicator size="large" />
      </View>
    )
  }

  if (error || !data) {
    return (
      <View style={styles.center}>
        <Stack.Screen options={{ headerShown: true, title: 'Liga' }} />
        <Text style={styles.err}>{error || 'No se pudo cargar la liga'}</Text>
      </View>
    )
  }

  const compartir = () =>
    Share.share({
      message: `Sumate a mi liga "${data.liga.nombre}" del Prode del Mundial con el código: ${data.liga.codigo}`,
    })

  const eliminar = () => {
    Alert.alert('Eliminar torneo', `¿Seguro que querés eliminar "${data.liga.nombre}"? No se puede deshacer.`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: async () => {
          try {
            await eliminarLiga(id)
            router.back()
          } catch (e) {
            Alert.alert('Error', e.message)
          }
        },
      },
    ])
  }

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: true, title: data.liga.nombre }} />

      <Pressable style={styles.codigo} onPress={compartir}>
        <Text style={styles.codigoLbl}>Código para invitar (tocá para compartir)</Text>
        <Text style={styles.codigoVal}>{data.liga.codigo}</Text>
      </Pressable>

      <FlatList
        contentContainerStyle={styles.list}
        data={data.ranking}
        keyExtractor={(j) => j._id}
        ListEmptyComponent={<Text style={styles.empty}>Sin jugadores todavía</Text>}
        renderItem={({ item, index }) => <RankingRow pos={index + 1} jugador={item} />}
        ListFooterComponent={
          data.liga.esCreador ? (
            <Pressable style={styles.eliminar} onPress={eliminar}>
              <Text style={styles.eliminarTxt}>🗑️ Eliminar torneo</Text>
            </Pressable>
          ) : null
        }
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  err: { color: '#b00', padding: 24, textAlign: 'center' },
  codigo: { backgroundColor: '#208AEF', padding: 16, alignItems: 'center' },
  codigoLbl: { color: '#cfe5ff', fontSize: 12 },
  codigoVal: { color: '#fff', fontSize: 26, fontWeight: '800', letterSpacing: 3, marginTop: 4 },
  list: { padding: 12 },
  empty: { textAlign: 'center', color: '#888', marginTop: 30 },
  eliminar: { marginTop: 24, padding: 14, borderRadius: 10, borderWidth: 1, borderColor: '#e23b3b', alignItems: 'center' },
  eliminarTxt: { color: '#e23b3b', fontWeight: '700' },
})
