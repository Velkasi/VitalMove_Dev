// TODO: Liste drag & drop pour ordonner les exercices dans un programme
import { View, Text, StyleSheet } from 'react-native'
import type { ProgramExercise } from '@/types/app.types'
import { Colors } from '@/lib/constants'

interface ExerciseOrderListProps { exercises: ProgramExercise[] }

export function ExerciseOrderList({ exercises }: ExerciseOrderListProps) {
  return (
    <View style={styles.container}>
      {exercises.map((pe) => (
        <Text key={pe.id} style={styles.item}>{pe.sort_order + 1}. {pe.exercise?.title ?? pe.exercise_id}</Text>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  container: { gap: 8 },
  item: { color: Colors.text.primary, padding: 8, backgroundColor: Colors.bg.input, borderRadius: 8 },
})
