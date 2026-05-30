// TODO: Upload vidéo avec expo-camera ou sélecteur depuis galerie
import { View, Text, StyleSheet } from 'react-native'
import { Colors } from '@/lib/constants'

export function VideoUploader() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Upload vidéo — TODO</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { padding: 16, borderWidth: 2, borderColor: Colors.bg.input, borderStyle: 'dashed', borderRadius: 12, alignItems: 'center' },
  text: { color: Colors.text.disabled },
})
