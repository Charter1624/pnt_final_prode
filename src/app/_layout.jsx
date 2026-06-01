import { useEffect } from 'react'
import { Stack, useRouter, useSegments } from 'expo-router'
import { ActivityIndicator, View } from 'react-native'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { AuthProvider, useAuth } from '../context/AuthContext'

// Layout raíz: provee la sesión y redirige según haya usuario o no.
// Rutas públicas (accesibles sin login): el grupo (auth) y la pantalla /legal.

function Guard() {
  const { user, cargando } = useAuth()
  const segments = useSegments()
  const router = useRouter()

  useEffect(() => {
    if (cargando) return
    const enAuth = segments[0] === '(auth)'
    const publica = enAuth || segments[0] === 'legal'
    if (!user && !publica) router.replace('/login')
    else if (user && enAuth) router.replace('/')
  }, [user, cargando, segments])

  if (cargando) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    )
  }

  return <Stack screenOptions={{ headerShown: false }} />
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <Guard />
      </AuthProvider>
    </SafeAreaProvider>
  )
}
