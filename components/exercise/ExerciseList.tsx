// TODO: Liste d'exercices avec FlatList
import { FlatList } from 'react-native'
import type { Exercise } from '@/types/app.types'
import { ExerciseCard } from './ExerciseCard'

interface ExerciseListProps { exercises: Exercise[] }

export function ExerciseList({ exercises }: ExerciseListProps) {
  return (
    <FlatList
      data={exercises}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <ExerciseCard exercise={item} />}
    />
  )
}
