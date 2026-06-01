import { useState } from 'react'
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native'
import { Link, useLocalSearchParams, useRouter } from 'expo-router'
import { reset } from '../../api/auth'

export default function Reset() {
  const router = useRouter()
  const params = useLocalSearchParams()
  const [email, setEmail] = useState(params.email || '')
  const [codigo, setCodigo] = useState('')
  const [password, setPassword] = useState('')
  const [cargando, setCargando] = useState(false)

  const onSubmit = async () => {
    if (!email || codigo.length !== 6 || password.length < 6) {
      return Alert.alert('Datos incompletos', 'Email, código de 6 dígitos y nueva contraseña (mín. 6).')
    }
    setCargando(true)
    try {
      await reset(email.trim().toLowerCase(), codigo.trim(), password)
      Alert.alert('Listo', 'Tu contraseña se actualizó. Iniciá sesión con la nueva.', [
        { text: 'OK', onPress: () => router.replace('/login') },
      ])
    } catch (e) {
      Alert.alert('Error', e.message)
    } finally {
      setCargando(false)
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nueva contraseña</Text>
      <Text style={styles.subtitle}>Ingresá el código que te llegó por mail.</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Código de 6 dígitos"
        keyboardType="number-pad"
        maxLength={6}
        value={codigo}
        onChangeText={setCodigo}
      />
      <TextInput
        style={styles.input}
        placeholder="Nueva contraseña (mín. 6)"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Pressable style={[styles.btn, cargando && styles.btnOff]} onPress={onSubmit} disabled={cargando}>
        <Text style={styles.btnText}>{cargando ? 'Guardando…' : 'Cambiar contraseña'}</Text>
      </Pressable>

      <Link href="/login" style={styles.link}>Volver al inicio de sesión</Link>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, gap: 12, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: '800', textAlign: 'center' },
  subtitle: { fontSize: 14, color: '#666', textAlign: 'center', marginBottom: 12 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12, fontSize: 16 },
  btn: { backgroundColor: '#208AEF', borderRadius: 10, paddingVertical: 14, alignItems: 'center', marginTop: 4 },
  btnOff: { opacity: 0.6 },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  link: { textAlign: 'center', color: '#208AEF', marginTop: 12 },
})
