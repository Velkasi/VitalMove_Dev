// TODO: Lecteur vidéo natif avec expo-av — contrôles accessibles
import { View, StyleSheet } from 'react-native'
import { Colors } from '@/lib/constants'

interface VideoPlayerProps {
  uri: string
  onProgress?: (percent: number) => void
  onEnd?: () => void
}

export function VideoPlayer({ uri, onProgress, onEnd }: VideoPlayerProps) {
  // TODO: Implémenter avec expo-av Video component
  return <View style={styles.player} />
}

const styles = StyleSheet.create({
  player: {
    width: '100%',
    aspectRatio: 16 / 9,
    backgroundColor: Colors.text.primary,
    borderRadius: 8,
  },
})
