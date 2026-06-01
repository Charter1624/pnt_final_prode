import { View, Text, Pressable, StyleSheet } from 'react-native'
import { Link } from 'expo-router'
import { useAuth } from '../../context/AuthContext'

export default function Perfil() {
  const { user, logout } = useAuth()

  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Text style={styles.avatarTxt}>{user?.name?.[0]?.toUpperCase() ?? '?'}</Text>
      </View>
      <Text style={styles.name}>{user?.name}</Text>
      <Text style={styles.email}>{user?.email}</Text>
      {user?.admin && <Text style={styles.badge}>ADMIN</Text>}

      <Pressable style={styles.btn} onPress={logout}>
        <Text style={styles.btnText}>Cerrar sesión</Text>
      </Pressable>

      <Link href="/legal" style={styles.legal}>
        Términos y política de privacidad
      </Link>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', paddingTop: 48, gap: 8, backgroundColor: '#fff' },
  avatar: { width: 90, height: 90, borderRadius: 45, backgroundColor: '#208AEF', justifyContent: 'center', alignItems: 'center' },
  avatarTxt: { color: '#fff', fontSize: 36, fontWeight: '800' },
  name: { fontSize: 22, fontWeight: '800', marginTop: 8 },
  email: { fontSize: 15, color: '#666' },
  badge: { marginTop: 4, backgroundColor: '#ffe08a', color: '#7a5b00', fontWeight: '800', paddingHorizontal: 10, paddingVertical: 2, borderRadius: 6, fontSize: 12 },
  btn: { marginTop: 32, backgroundColor: '#e23b3b', borderRadius: 10, paddingVertical: 14, paddingHorizontal: 40 },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  legal: { marginTop: 24, color: '#208AEF', fontSize: 14 },
})
