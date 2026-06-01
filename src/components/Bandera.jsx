import { Image } from 'expo-image'

// Bandera de un equipo a partir de su código de país (ISO), vía flagcdn.
// Sin API key: es solo una URL de imagen.
export default function Bandera({ codigo, size = 30 }) {
  if (!codigo) return null
  return (
    <Image
      source={{ uri: `https://flagcdn.com/w80/${codigo}.png` }}
      style={{ width: size, height: Math.round(size * 0.66), borderRadius: 3, backgroundColor: '#eee' }}
      contentFit="cover"
    />
  )
}
