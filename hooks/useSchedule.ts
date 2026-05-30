import { useQuery } from '@tanstack/react-query'
import { getTodaySchedule, getSchedule } from '@/services/schedule.service'
import { queryKeys } from '@/lib/queryKeys'

export function useTodaySchedule(patientId: string) {
  return useQuery({
    queryKey: queryKeys.todaySchedule(patientId),
    queryFn: () => getTodaySchedule(patientId),
    enabled: !!patientId,
  })
}

export function useSchedule(patientId: string, from: string, to: string) {
  return useQuery({
    queryKey: [...queryKeys.schedule(patientId), from, to],
    queryFn: () => getSchedule(patientId, from, to),
    enabled: !!patientId && !!from && !!to,
  })
}
