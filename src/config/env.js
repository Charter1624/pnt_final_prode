import { Platform } from 'react-native'
import Constants from 'expo-constants'

// URL base del backend (la "costura" del plan: la red sale toda por acá).
//
// El "gotcha de red": la URL depende de DÓNDE corre la app.
// En Expo Go (celular físico o emulador) Expo nos dice la IP de tu PC en la red
// vía hostUri (ej "192.168.0.10:8081"); usamos esa IP para pegarle al backend
// en el puerto 3000. Así funciona en el celular SIN hardcodear nada.
//
// Fallbacks: emulador Android (10.0.2.2) y web / simulador iOS (localhost).

const devHost = Constants.expoConfig?.hostUri?.split(':')?.[0]

function baseHost() {
  if (devHost && devHost !== 'localhost' && devHost !== '127.0.0.1') {
    return `http://${devHost}:3000`
  }
  if (Platform.OS === 'android') return 'http://10.0.2.2:3000'
  return 'http://localhost:3000'
}

export const API_URL = `${baseHost()}/api`
