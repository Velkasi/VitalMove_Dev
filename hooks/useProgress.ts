import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  logProgress,
  getPatientAdherence,
  getAllAdherence,
  getRecentPainAlerts,
  getProgressHistory,
  getTodayProgress,
} from '@/services/progress.service'
import { queryKeys } from '@/lib/queryKeys'

export function useAllAdherence() {
  return useQuery({
    queryKey: queryKeys.allAdherence,
    queryFn: getAllAdherence,
  })
}

export function usePainAlerts(threshold = 7) {
  return useQuery({
    queryKey: queryKeys.painAlerts,
    queryFn: () => getRecentPainAlerts(threshold),
  })
}

export function usePatientAdherence(patientId: string) {
  return useQuery({
    queryKey: queryKeys.adherence(patientId),
    queryFn: () => getPatientAdherence(patientId),
    enabled: !!patientId,
  })
}

export function useProgressHistory(patientId: string) {
  return useQuery({
    queryKey: queryKeys.progressHistory(patientId),
    queryFn: () => getProgressHistory(patientId),
    enabled: !!patientId,
  })
}

export function useTodayProgress(patientId: string) {
  return useQuery({
    queryKey: queryKeys.todayProgress(patientId),
    queryFn: () => getTodayProgress(patientId),
    enabled: !!patientId,
  })
}

export function useLogProgress() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: logProgress,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.progress(variables.patientId) })
      queryClient.invalidateQueries({ queryKey: queryKeys.progressHistory(variables.patientId) })
      queryClient.invalidateQueries({ queryKey: queryKeys.todayProgress(variables.patientId) })
      queryClient.invalidateQueries({ queryKey: queryKeys.adherence(variables.patientId) })
      queryClient.invalidateQueries({ queryKey: queryKeys.todaySchedule(variables.patientId) })
    },
  })
}
