import { Platform } from 'react-native'

// URL base del backend. El "gotcha de red": la URL depende de DÓNDE corre la app.
//   - Web / simulador iOS:   http://localhost:3000
//   - Emulador Android:      http://10.0.2.2:3000  (alias fijo a tu PC)
//   - Celular físico:        http://<IP-de-tu-PC>:3000  (cambialo abajo)
//
// Para celular físico (Expo Go), reemplazá HOST por la IP de tu compu en la red,
// p. ej. 'http://192.168.0.10:3000'.

const HOST = Platform.select({
  android: 'http://10.0.2.2:3000',
  default: 'http://localhost:3000',
})

export const API_URL = `${HOST}/api`
