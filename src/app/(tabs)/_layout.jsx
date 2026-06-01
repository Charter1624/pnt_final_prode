import { Tabs } from 'expo-router'
import { useAuth } from '../../context/AuthContext'

export default function TabsLayout() {
  const { user } = useAuth()

  return (
    <Tabs screenOptions={{ headerShown: true }}>
      <Tabs.Screen name="index" options={{ title: 'Partidos' }} />
      <Tabs.Screen name="ranking" options={{ title: 'Ranking' }} />
      <Tabs.Screen name="mis-pronosticos" options={{ title: 'Mis pronósticos' }} />
      <Tabs.Screen name="perfil" options={{ title: 'Perfil' }} />
      {/* El tab Admin solo aparece para el admin (href: null lo oculta) */}
      <Tabs.Screen name="admin" options={{ title: 'Admin', href: user?.admin ? undefined : null }} />
    </Tabs>
  )
}
