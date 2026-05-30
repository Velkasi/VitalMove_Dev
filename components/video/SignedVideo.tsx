// Fetch la signed URL via useVideoUrl puis rend VideoPlayer
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native'
import { useVideoUrl } from '@/hooks/useVideoUrl'
import { VideoPlayer } from './VideoPlayer'
import { Colors } from '@/lib/constants'

interface SignedVideoProps {
  videoId: string
  onProgress?: (percent: number) => void
  onEnd?: () => void
}

export function SignedVideo({ videoId, onProgress, onEnd }: SignedVideoProps) {
  const { data: url, isLoading, error } = useVideoUrl(videoId)

  if (isLoading) {
    return <View style={styles.center}><ActivityIndicator color={Colors.primary[500]} /></View>
  }

  if (error || !url) {
    return <View style={styles.center}><Text style={styles.errorText}>Vidéo indisponible</Text></View>
  }

  return <VideoPlayer uri={url} onProgress={onProgress} onEnd={onEnd} />
}

const styles = StyleSheet.create({
  center: { width: '100%', aspectRatio: 16 / 9, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.bg.input, borderRadius: 8 },
  errorText: { color: Colors.status.error },
})
