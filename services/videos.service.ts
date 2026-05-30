// Génère des signed URLs via l'Edge Function (TTL 1h)
import { supabase } from './supabase'
import type { SignedVideoUrlResponse } from '@/types/app.types'

const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL!

export async function getSignedVideoUrl(videoId: string): Promise<string> {
  const { data, error } = await supabase.functions.invoke<SignedVideoUrlResponse>(
    'generate-video-url',
    { body: { videoId } }
  )
  if (error) throw error
  if (!data) throw new Error('No data returned from generate-video-url')
  return data.signedUrl
}

/** Upload une vidéo dans le bucket exercise-videos */
export async function uploadVideo(params: {
  practitionerId: string
  exerciseId: string
  file: Blob
  filename: string
  mimeType: string
}): Promise<string> {
  const storagePath = `${params.practitionerId}/${params.exerciseId}/${params.filename}`
  const { error } = await supabase.storage
    .from('exercise-videos')
    .upload(storagePath, params.file, { contentType: params.mimeType, upsert: false })
  if (error) throw error
  return storagePath
}
