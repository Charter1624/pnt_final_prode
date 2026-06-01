import { ScrollView, Text, StyleSheet } from 'react-native'
import { Stack } from 'expo-router'

export default function Legal() {
  return (
    <ScrollView style={styles.c} contentContainerStyle={styles.content}>
      <Stack.Screen options={{ headerShown: true, title: 'Términos y privacidad' }} />

      <Text style={styles.h1}>Términos de uso</Text>
      <Text style={styles.p}>
        Prode Mundial 2026 es una aplicación gratuita y sin fines comerciales, hecha para jugar un prode
        entre amigos. No se manejan apuestas ni dinero real: los pronósticos son solo por diversión.
      </Text>
      <Text style={styles.p}>
        Al usar la app aceptás estos términos. Sos responsable de los pronósticos que cargás y del uso de
        tu cuenta. No garantizamos disponibilidad continua del servicio ni la exactitud de fechas o
        resultados (los resultados los carga un administrador). Podemos modificar o discontinuar la app en
        cualquier momento.
      </Text>

      <Text style={styles.h1}>Política de privacidad</Text>
      <Text style={styles.h2}>Qué datos guardamos</Text>
      <Text style={styles.p}>
        • Tu nombre y email (para identificarte e iniciar sesión).{'\n'}
        • Tu contraseña, guardada siempre cifrada (hash con bcrypt) — nunca en texto plano.{'\n'}
        • Tus pronósticos y las ligas a las que te unís.
      </Text>
      <Text style={styles.h2}>Para qué los usamos</Text>
      <Text style={styles.p}>
        Únicamente para hacer funcionar el prode: autenticarte, calcular puntajes y armar los rankings de
        tus ligas. No vendemos ni compartimos tus datos con terceros con fines comerciales.
      </Text>
      <Text style={styles.h2}>Dónde se guardan</Text>
      <Text style={styles.p}>
        En una base de datos MongoDB (Atlas). El ranking de una liga solo lo ven sus miembros; nadie puede
        ver ni editar los pronósticos de otra persona.
      </Text>
      <Text style={styles.h2}>Tus derechos</Text>
      <Text style={styles.p}>
        Podés pedir la baja de tu cuenta y la eliminación de tus datos contactando al administrador de la
        app.
      </Text>

      <Text style={styles.nota}>
        Nota: esta app es un proyecto académico/entre amigos. Este texto es informativo y no constituye
        asesoramiento legal.
      </Text>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  c: { flex: 1, backgroundColor: '#fff' },
  content: { padding: 20, paddingBottom: 40 },
  h1: { fontSize: 20, fontWeight: '800', marginTop: 16, marginBottom: 8 },
  h2: { fontSize: 15, fontWeight: '700', marginTop: 12, marginBottom: 4 },
  p: { fontSize: 14, color: '#444', lineHeight: 21, marginBottom: 6 },
  nota: { fontSize: 12, color: '#888', fontStyle: 'italic', marginTop: 24 },
})
