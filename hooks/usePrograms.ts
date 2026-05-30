import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getPrograms, getPatientPrograms, assignProgram, getActivePatientProgram } from '@/services/programs.service'
import { queryKeys } from '@/lib/queryKeys'

export function useActiveProgram(patientId: string) {
  return useQuery({
    queryKey: queryKeys.activeProgram(patientId),
    queryFn: () => getActivePatientProgram(patientId),
    enabled: !!patientId,
  })
}

export function usePrograms() {
  return useQuery({
    queryKey: queryKeys.programs,
    queryFn: getPrograms,
  })
}

export function usePatientPrograms(patientId: string) {
  return useQuery({
    queryKey: queryKeys.patientPrograms(patientId),
    queryFn: () => getPatientPrograms(patientId),
    enabled: !!patientId,
  })
}

export function useAssignProgram() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: assignProgram,
    onSuccess: (_, { patientId }) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.patientPrograms(patientId) })
    },
  })
}
