import { supabase } from './supabase'
import type { Patient } from '@/types/app.types'

/** Invite un patient par email (magic link) via l'edge function invite-patient. */
export async function invitePatient(params: {
  email: string
  fullName: string
  pathology?: string
}): Promise<{ patientId: string }> {
  const { data, error } = await supabase.functions.invoke<{ success: boolean; patientId: string; error?: string }>(
    'invite-patient',
    { body: { email: params.email, fullName: params.fullName, pathology: params.pathology } }
  )
  if (error) throw error
  if (!data?.success) throw new Error(data?.error ?? "Échec de l'invitation")
  return { patientId: data.patientId }
}

export async function getPatients(): Promise<Patient[]> {
  const { data, error } = await supabase
    .from('patients')
    .select('*')
    .eq('is_active', true)
    .order('full_name')
  if (error) throw error
  return data
}

export async function getPatient(id: string): Promise<Patient> {
  const { data, error } = await supabase
    .from('patients')
    .select('*')
    .eq('id', id)
    .single()
  if (error) throw error
  return data
}

export async function updatePatient(id: string, updates: Partial<Patient>): Promise<Patient> {
  const { data, error } = await supabase
    .from('patients')
    .update(updates)
    .eq('id', id)
    .select()
    .single()
  if (error) throw error
  return data
}

/** Enregistre le token Expo Push du patient (pour les rappels). */
export async function savePushToken(patientId: string, token: string): Promise<void> {
  const { error } = await supabase
    .from('patients')
    .update({ push_token: token } as never)
    .eq('id', patientId)
  if (error) throw error
}

export async function deactivatePatient(id: string): Promise<void> {
  const { error } = await supabase
    .from('patients')
    .update({ is_active: false })
    .eq('id', id)
  if (error) throw error
}
