// TODO: Carte exercice avec vignette, durée, statut
import { View, Text, StyleSheet } from 'react-native'
import type { Exercise } from '@/types/app.types'
import { Colors } from '@/lib/constants'

interface ExerciseCardProps { exercise: Exercise }

export function ExerciseCard({ exercise }: ExerciseCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{exercise.title}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  card: { padding: 12, backgroundColor: Colors.bg.card, borderRadius: 12, marginBottom: 8 },
  title: { color: Colors.text.primary, fontWeight: '600' },
})
