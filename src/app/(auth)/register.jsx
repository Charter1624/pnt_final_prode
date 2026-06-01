import { useState } from 'react'
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native'
import { Link } from 'expo-router'
import { useAuth } from '../../context/AuthContext'

export default function Register() {
  const { register } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [cargando, setCargando] = useState(false)

  const onSubmit = async () => {
    if (!name || !email || !password) return Alert.alert('Faltan datos', 'Completá todos los campos')
    setCargando(true)
    try {
      await register(name.trim(), email.trim().toLowerCase(), password)
    } catch (e) {
      Alert.alert('Error', e.message)
    } finally {
      setCargando(false)
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Crear cuenta</Text>

      <TextInput style={styles.input} placeholder="Nombre" value={name} onChangeText={setName} />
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
        placeholder="Contraseña (mín. 6)"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Pressable style={[styles.btn, cargando && styles.btnOff]} onPress={onSubmit} disabled={cargando}>
        <Text style={styles.btnText}>{cargando ? 'Creando…' : 'Registrarme'}</Text>
      </Pressable>

      <Link href="/login" style={styles.link}>
        ¿Ya tenés cuenta? Iniciá sesión
      </Link>

      <Text style={styles.legal}>
        Al registrarte aceptás los{' '}
        <Link href="/legal" style={styles.legalLink}>Términos y la Política de privacidad</Link>.
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, gap: 12, backgroundColor: '#fff' },
  title: { fontSize: 26, fontWeight: '800', textAlign: 'center', marginBottom: 8 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12, fontSize: 16 },
  btn: { backgroundColor: '#208AEF', borderRadius: 10, paddingVertical: 14, alignItems: 'center', marginTop: 4 },
  btnOff: { opacity: 0.6 },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  link: { textAlign: 'center', color: '#208AEF', marginTop: 12 },
  legal: { textAlign: 'center', color: '#999', fontSize: 12, marginTop: 16, lineHeight: 18 },
  legalLink: { color: '#208AEF' },
})
