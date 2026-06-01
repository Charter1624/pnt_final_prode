import { useState } from 'react'
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native'
import { Link } from 'expo-router'
import { useAuth } from '../../context/AuthContext'

export default function Login() {
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [cargando, setCargando] = useState(false)

  const onSubmit = async () => {
    if (!email || !password) return Alert.alert('Faltan datos', 'Completá email y contraseña')
    setCargando(true)
    try {
      await login(email.trim().toLowerCase(), password)
    } catch (e) {
      Alert.alert('Error', e.message)
    } finally {
      setCargando(false)
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>⚽ Prode Mundial 2026</Text>
      <Text style={styles.subtitle}>Iniciá sesión para jugar</Text>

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
        placeholder="Contraseña"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Pressable style={[styles.btn, cargando && styles.btnOff]} onPress={onSubmit} disabled={cargando}>
        <Text style={styles.btnText}>{cargando ? 'Entrando…' : 'Ingresar'}</Text>
      </Pressable>

      <Link href="/forgot" style={styles.link}>
        ¿Olvidaste tu contraseña?
      </Link>
      <Link href="/register" style={styles.link}>
        ¿No tenés cuenta? Registrate
      </Link>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, gap: 12, backgroundColor: '#fff' },
  title: { fontSize: 26, fontWeight: '800', textAlign: 'center' },
  subtitle: { fontSize: 15, color: '#666', textAlign: 'center', marginBottom: 12 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12, fontSize: 16 },
  btn: { backgroundColor: '#208AEF', borderRadius: 10, paddingVertical: 14, alignItems: 'center', marginTop: 4 },
  btnOff: { opacity: 0.6 },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  link: { textAlign: 'center', color: '#208AEF', marginTop: 10 },
})
