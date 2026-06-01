import { useCallback, useState } from 'react'
import { View, Text, TextInput, Pressable, FlatList, StyleSheet, Alert, ActivityIndicator } from 'react-native'
import { useFocusEffect, useRouter } from 'expo-router'
import { misLigas, crearLiga, unirseLiga } from '../../api/ligas'

export default function Ligas() {
  const router = useRouter()
  const [ligas, setLigas] = useState([])
  const [cargando, setCargando] = useState(true)
  const [nombre, setNombre] = useState('')
  const [codigo, setCodigo] = useState('')
  const [busy, setBusy] = useState(false)

  const cargar = useCallback(async () => {
    try {
      setLigas(await misLigas())
    } catch {
      // ignoramos; se muestra vacío
    } finally {
      setCargando(false)
    }
  }, [])

  useFocusEffect(
    useCallback(() => {
      cargar()
    }, [cargar])
  )

  const crear = async () => {
    if (nombre.trim().length < 2) return Alert.alert('Nombre corto', 'Poné al menos 2 letras')
    setBusy(true)
    try {
      const { liga } = await crearLiga(nombre.trim())
      setNombre('')
      await cargar()
      Alert.alert('Liga creada 🎉', `Compartí este código con tus amigos para que se sumen:\n\n${liga.codigo}`)
    } catch (e) {
      Alert.alert('Error', e.message)
    } finally {
      setBusy(false)
    }
  }

  const unirse = async () => {
    if (!codigo.trim()) return Alert.alert('Falta el código')
    setBusy(true)
    try {
      await unirseLiga(codigo.trim())
      setCodigo('')
      await cargar()
      Alert.alert('Listo', 'Te uniste a la liga')
    } catch (e) {
      Alert.alert('Error', e.message)
    } finally {
      setBusy(false)
    }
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
      data={ligas}
      keyExtractor={(l) => l._id}
      ListHeaderComponent={
        <View>
          <View style={styles.card}>
            <Text style={styles.h}>Crear una liga</Text>
            <TextInput style={styles.input} placeholder="Nombre (ej: Amigos del barrio)" value={nombre} onChangeText={setNombre} />
            <Pressable style={[styles.btn, busy && styles.off]} onPress={crear} disabled={busy}>
              <Text style={styles.btnTxt}>Crear</Text>
            </Pressable>
          </View>

          <View style={styles.card}>
            <Text style={styles.h}>Unirme con un código</Text>
            <TextInput
              style={styles.input}
              placeholder="Código de invitación"
              autoCapitalize="characters"
              value={codigo}
              onChangeText={setCodigo}
            />
            <Pressable style={[styles.btn, styles.btn2, busy && styles.off]} onPress={unirse} disabled={busy}>
              <Text style={styles.btnTxt}>Unirme</Text>
            </Pressable>
          </View>

          <Text style={styles.sub}>Mis ligas</Text>
        </View>
      }
      ListEmptyComponent={
        <Text style={styles.empty}>Todavía no estás en ninguna liga. Creá una o unite con un código.</Text>
      }
      renderItem={({ item }) => (
        <Pressable style={styles.liga} onPress={() => router.push(`/liga/${item._id}`)}>
          <View style={{ flex: 1 }}>
            <Text style={styles.ligaNom}>{item.nombre}</Text>
            <Text style={styles.ligaMeta}>
              {item.miembros?.length ?? 0} miembros · código {item.codigo}
            </Text>
          </View>
          <Text style={styles.chev}>›</Text>
        </Pressable>
      )}
    />
  )
}

const styles = StyleSheet.create({
  list: { padding: 12, backgroundColor: '#f5f5f5', flexGrow: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: '#eee' },
  h: { fontSize: 15, fontWeight: '800', marginBottom: 8 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10, fontSize: 15, marginBottom: 8 },
  btn: { backgroundColor: '#208AEF', borderRadius: 8, paddingVertical: 11, alignItems: 'center' },
  btn2: { backgroundColor: '#1ca65a' },
  off: { opacity: 0.6 },
  btnTxt: { color: '#fff', fontWeight: '700' },
  sub: { fontSize: 16, fontWeight: '800', marginTop: 6, marginBottom: 8 },
  empty: { textAlign: 'center', color: '#888', marginTop: 20 },
  liga: { backgroundColor: '#fff', borderRadius: 12, padding: 14, marginBottom: 8, borderWidth: 1, borderColor: '#eee', flexDirection: 'row', alignItems: 'center' },
  ligaNom: { fontSize: 16, fontWeight: '700' },
  ligaMeta: { fontSize: 13, color: '#888', marginTop: 2 },
  chev: { fontSize: 28, color: '#ccc', fontWeight: '300' },
})
