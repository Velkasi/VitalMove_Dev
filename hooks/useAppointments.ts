import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getPatientAppointments,
  getUpcomingAppointment,
  createAppointment,
  updateAppointment,
  cancelAppointment,
} from '@/services/appointments.service'
import { queryKeys } from '@/lib/queryKeys'

export function useAppointments(patientId: string) {
  return useQuery({
    queryKey: queryKeys.appointments(patientId),
    queryFn: () => getPatientAppointments(patientId),
    enabled: !!patientId,
  })
}

export function useUpcomingAppointment(patientId: string) {
  return useQuery({
    queryKey: queryKeys.upcomingAppointment(patientId),
    queryFn: () => getUpcomingAppointment(patientId),
    enabled: !!patientId,
  })
}

function invalidate(queryClient: ReturnType<typeof useQueryClient>, patientId: string) {
  queryClient.invalidateQueries({ queryKey: queryKeys.appointments(patientId) })
  queryClient.invalidateQueries({ queryKey: queryKeys.upcomingAppointment(patientId) })
}

export function useCreateAppointment(patientId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: createAppointment,
    onSuccess: () => invalidate(queryClient, patientId),
  })
}

export function useUpdateAppointment(patientId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({
      id,
      updates,
    }: {
      id: string
      updates: Parameters<typeof updateAppointment>[1]
    }) => updateAppointment(id, updates),
    onSuccess: () => invalidate(queryClient, patientId),
  })
}

export function useCancelAppointment(patientId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: cancelAppointment,
    onSuccess: () => invalidate(queryClient, patientId),
  })
}
