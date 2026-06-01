import { useState } from 'react'
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native'
import { Link, useRouter } from 'expo-router'
import { forgot } from '../../api/auth'

export default function Forgot() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [cargando, setCargando] = useState(false)

  const onSubmit = async () => {
    if (!email.trim()) return Alert.alert('Falta el email')
    setCargando(true)
    try {
      await forgot(email.trim().toLowerCase())
      Alert.alert(
        'Revisá tu correo',
        'Si el email existe, te enviamos un código para cambiar la contraseña.',
        [{ text: 'OK', onPress: () => router.push({ pathname: '/reset', params: { email: email.trim().toLowerCase() } }) }]
      )
    } catch (e) {
      Alert.alert('Error', e.message)
    } finally {
      setCargando(false)
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recuperar contraseña</Text>
      <Text style={styles.subtitle}>Te mandamos un código por mail para crear una nueva.</Text>

      <TextInput
        style={styles.input}
        placeholder="Tu email"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      <Pressable style={[styles.btn, cargando && styles.btnOff]} onPress={onSubmit} disabled={cargando}>
        <Text style={styles.btnText}>{cargando ? 'Enviando…' : 'Enviar código'}</Text>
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
