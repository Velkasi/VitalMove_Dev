import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getMedications,
  createMedication,
  updateMedication,
  deleteMedication,
  logIntake,
  removeIntake,
} from '@/services/medications.service'
import { queryKeys } from '@/lib/queryKeys'

export function useMedications(patientId: string) {
  return useQuery({
    queryKey: queryKeys.medications(patientId),
    queryFn: () => getMedications(patientId),
    enabled: !!patientId,
  })
}

export function useCreateMedication(patientId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: createMedication,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.medications(patientId) })
    },
  })
}

export function useUpdateMedication(patientId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({
      id,
      updates,
    }: {
      id: string
      updates: Parameters<typeof updateMedication>[1]
    }) => updateMedication(id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.medications(patientId) })
    },
  })
}

export function useDeleteMedication(patientId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: deleteMedication,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.medications(patientId) })
    },
  })
}

export function useLogIntake(patientId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ medicationId, intakeDate }: { medicationId: string; intakeDate: string }) =>
      logIntake(medicationId, intakeDate),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.medications(patientId) })
    },
  })
}

export function useRemoveIntake(patientId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ medicationId, intakeDate }: { medicationId: string; intakeDate: string }) =>
      removeIntake(medicationId, intakeDate),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.medications(patientId) })
    },
  })
}
