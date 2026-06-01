import { useState } from 'react'
import { View, Text, Pressable, StyleSheet, Alert } from 'react-native'
import { Image } from 'expo-image'
import { Link, useRouter } from 'expo-router'
import * as ImagePicker from 'expo-image-picker'
import { useAuth } from '../../context/AuthContext'
import { forgot } from '../../api/auth'

export default function Perfil() {
  const { user, logout, actualizarFoto } = useAuth()
  const router = useRouter()
  const [subiendo, setSubiendo] = useState(false)

  const cambiarFoto = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync()
    if (!perm.granted) return Alert.alert('Permiso necesario', 'Necesito acceso a tus fotos para cambiar el avatar.')

    const res = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.4,
      base64: true,
    })
    if (res.canceled) return
    const asset = res.assets?.[0]
    if (!asset?.base64) return

    setSubiendo(true)
    try {
      await actualizarFoto(`data:image/jpeg;base64,${asset.base64}`)
    } catch (e) {
      Alert.alert('Error', e.message?.includes('700000') ? 'La foto es muy grande, probá con otra.' : e.message)
    } finally {
      setSubiendo(false)
    }
  }

  const cambiarPassword = async () => {
    try {
      await forgot(user.email)
    } catch {
      // igual seguimos al reset
    }
    Alert.alert(
      'Cambiar contraseña',
      `Te enviamos un código a ${user.email}. Ingresalo en la próxima pantalla para poner una nueva.`,
      [{ text: 'OK', onPress: () => router.push({ pathname: '/reset', params: { email: user.email } }) }]
    )
  }

  return (
    <View style={styles.container}>
      <Pressable onPress={cambiarFoto} style={styles.avatarWrap}>
        {user?.profilePic ? (
          <Image source={{ uri: user.profilePic }} style={styles.avatarImg} contentFit="cover" />
        ) : (
          <View style={styles.avatar}>
            <Text style={styles.avatarTxt}>{user?.name?.[0]?.toUpperCase() ?? '?'}</Text>
          </View>
        )}
        <Text style={styles.cambiarFoto}>{subiendo ? 'Subiendo…' : '✏️ Cambiar foto'}</Text>
      </Pressable>

      <Text style={styles.name}>{user?.name}</Text>
      <Text style={styles.email}>{user?.email}</Text>
      {user?.admin && <Text style={styles.badge}>ADMIN</Text>}

      <Pressable style={styles.btnSec} onPress={cambiarPassword}>
        <Text style={styles.btnSecTxt}>Cambiar contraseña</Text>
      </Pressable>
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
  container: { flex: 1, alignItems: 'center', paddingTop: 48, gap: 6, backgroundColor: '#fff' },
  avatarWrap: { alignItems: 'center' },
  avatar: { width: 90, height: 90, borderRadius: 45, backgroundColor: '#208AEF', justifyContent: 'center', alignItems: 'center' },
  avatarImg: { width: 90, height: 90, borderRadius: 45, backgroundColor: '#eee' },
  avatarTxt: { color: '#fff', fontSize: 36, fontWeight: '800' },
  cambiarFoto: { color: '#208AEF', fontSize: 13, marginTop: 6 },
  name: { fontSize: 22, fontWeight: '800', marginTop: 8 },
  email: { fontSize: 15, color: '#666' },
  badge: { marginTop: 4, backgroundColor: '#ffe08a', color: '#7a5b00', fontWeight: '800', paddingHorizontal: 10, paddingVertical: 2, borderRadius: 6, fontSize: 12 },
  btnSec: { marginTop: 28, borderWidth: 1, borderColor: '#208AEF', borderRadius: 10, paddingVertical: 12, paddingHorizontal: 40 },
  btnSecTxt: { color: '#208AEF', fontSize: 15, fontWeight: '700' },
  btn: { marginTop: 12, backgroundColor: '#e23b3b', borderRadius: 10, paddingVertical: 14, paddingHorizontal: 40 },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  legal: { marginTop: 20, color: '#208AEF', fontSize: 14 },
})
