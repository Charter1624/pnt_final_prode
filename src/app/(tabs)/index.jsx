import { useState } from 'react'
import { View, Text, Pressable, StyleSheet } from 'react-native'
import ProximosPartidos from '../../components/ProximosPartidos'
import GruposGrid from '../../components/GruposGrid'
import Cuadro from '../../components/Cuadro'

const VISTAS = [
  { key: 'proximos', label: 'Próximos' },
  { key: 'grupos', label: 'Grupos' },
  { key: 'cuadro', label: 'Cuadro' },
]

export default function Partidos() {
  const [vista, setVista] = useState('proximos')

  return (
    <View style={styles.container}>
      <View style={styles.seg}>
        {VISTAS.map((v) => {
          const activo = vista === v.key
          return (
            <Pressable key={v.key} style={[styles.segBtn, activo && styles.segActivo]} onPress={() => setVista(v.key)}>
              <Text style={[styles.segTxt, activo && styles.segTxtActivo]}>{v.label}</Text>
            </Pressable>
          )
        })}
      </View>

      <View style={styles.body}>
        {vista === 'proximos' && <ProximosPartidos />}
        {vista === 'grupos' && <GruposGrid />}
        {vista === 'cuadro' && <Cuadro />}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  body: { flex: 1 },
  seg: { flexDirection: 'row', backgroundColor: '#e6e6e6', margin: 12, borderRadius: 10, padding: 3 },
  segBtn: { flex: 1, paddingVertical: 9, borderRadius: 8, alignItems: 'center' },
  segActivo: { backgroundColor: '#fff', shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 2, elevation: 1 },
  segTxt: { fontSize: 14, fontWeight: '600', color: '#666' },
  segTxtActivo: { color: '#208AEF', fontWeight: '800' },
})
