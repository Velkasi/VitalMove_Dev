import { useQuery } from '@tanstack/react-query'
import { getPractitioner } from '@/services/practitioners.service'
import { queryKeys } from '@/lib/queryKeys'

export function usePractitioner(id: string | undefined) {
  return useQuery({
    queryKey: queryKeys.practitioner(id ?? ''),
    queryFn: () => getPractitioner(id as string),
    enabled: !!id,
  })
}
