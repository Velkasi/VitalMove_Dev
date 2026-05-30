import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getPrograms,
  getProgram,
  getPatientPrograms,
  assignProgramWithSchedule,
  getActivePatientProgram,
  createProgram,
  updateProgram,
  deleteProgram,
} from '@/services/programs.service'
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

export function useProgram(id: string) {
  return useQuery({
    queryKey: queryKeys.program(id),
    queryFn: () => getProgram(id),
    enabled: !!id,
  })
}

export function usePatientPrograms(patientId: string) {
  return useQuery({
    queryKey: queryKeys.patientPrograms(patientId),
    queryFn: () => getPatientPrograms(patientId),
    enabled: !!patientId,
  })
}

export function useCreateProgram() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: createProgram,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.programs }),
  })
}

export function useUpdateProgram() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Parameters<typeof updateProgram>[1] }) =>
      updateProgram(id, updates),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.programs })
      queryClient.invalidateQueries({ queryKey: queryKeys.program(id) })
    },
  })
}

export function useDeleteProgram() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: deleteProgram,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.programs }),
  })
}

/** Attribution + génération du planning (schedule_entries). */
export function useAssignProgram() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: assignProgramWithSchedule,
    onSuccess: ({ patientProgram }, { patientId }) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.patientPrograms(patientId) })
      queryClient.invalidateQueries({ queryKey: queryKeys.activeProgram(patientId) })
      queryClient.invalidateQueries({ queryKey: queryKeys.schedule(patientId) })
      queryClient.invalidateQueries({ queryKey: queryKeys.allAdherence })
      void patientProgram
    },
  })
}
