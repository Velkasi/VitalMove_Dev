// TODO: Modal de validation fin d'exercice — EVA, difficulté, notes
import { View, Text, StyleSheet } from 'react-native'
import { Colors } from '@/lib/constants'

interface ValidationModalProps {
  visible: boolean
  onSubmit: (data: { painLevel: number; difficultyFelt: number; notes?: string }) => void
  onDismiss: () => void
}

export function ValidationModal({ visible, onSubmit, onDismiss }: ValidationModalProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Modal validation — TODO</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'flex-end' },
  text: { color: Colors.text.secondary },
})
