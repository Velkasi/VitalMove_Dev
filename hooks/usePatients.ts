import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getPatients, getPatient, updatePatient, invitePatient } from '@/services/patients.service'
import { queryKeys } from '@/lib/queryKeys'

export function usePatients() {
  return useQuery({
    queryKey: queryKeys.patients,
    queryFn: getPatients,
  })
}

export function usePatient(id: string) {
  return useQuery({
    queryKey: queryKeys.patient(id),
    queryFn: () => getPatient(id),
    enabled: !!id,
  })
}

export function useUpdatePatient() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Parameters<typeof updatePatient>[1] }) =>
      updatePatient(id, updates),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.patient(id) })
      queryClient.invalidateQueries({ queryKey: queryKeys.patients })
    },
  })
}

export function useInvitePatient() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: invitePatient,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.patients }),
  })
}
