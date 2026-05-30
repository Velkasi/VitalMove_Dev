import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getExercises, getExercise, createExercise, updateExercise, deleteExercise } from '@/services/exercises.service'
import { queryKeys } from '@/lib/queryKeys'

export function useExercises() {
  return useQuery({
    queryKey: queryKeys.exercises,
    queryFn: getExercises,
  })
}

export function useExercise(id: string) {
  return useQuery({
    queryKey: queryKeys.exercise(id),
    queryFn: () => getExercise(id),
    enabled: !!id,
  })
}

export function useCreateExercise() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: createExercise,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.exercises }),
  })
}

export function useDeleteExercise() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: deleteExercise,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.exercises }),
  })
}
