import { useQuery } from '@tanstack/react-query'
import { getSignedVideoUrl } from '@/services/videos.service'
import { queryKeys } from '@/lib/queryKeys'

export function useVideoUrl(videoId: string) {
  return useQuery({
    queryKey: queryKeys.videoUrl(videoId),
    queryFn: () => getSignedVideoUrl(videoId),
    enabled: !!videoId,
    staleTime: 1000 * 50 * 60, // 50 min (signed URL TTL = 1h)
    gcTime: 1000 * 60 * 60,
  })
}
