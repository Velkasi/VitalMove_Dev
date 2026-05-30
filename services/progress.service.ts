// TODO: Enregistrement et lecture de la progression patient
import { supabase } from './supabase'
import type { ProgressTracking, PatientAdherence } from '@/types/app.types'

export async function logProgress(entry: {
  patientId: string
  patientProgramId: string
  programExerciseId: string
  scheduledDate: string
  setsCompleted?: number
  painLevel?: number
  difficultyFelt?: number
  patientNotes?: string
  videoWatchPercent?: number
}): Promise<ProgressTracking> {
  const { data, error } = await supabase
    .from('progress_tracking')
    .insert({
      patient_id: entry.patientId,
      patient_program_id: entry.patientProgramId,
      program_exercise_id: entry.programExerciseId,
      scheduled_date: entry.scheduledDate,
      completed_at: new Date().toISOString(),
      sets_completed: entry.setsCompleted ?? null,
      pain_level: entry.painLevel ?? null,
      difficulty_felt: entry.difficultyFelt ?? null,
      patient_notes: entry.patientNotes ?? null,
      video_watch_percent: entry.videoWatchPercent ?? null,
    })
    .select()
    .single()
  if (error) throw error
  return data
}

/** Toutes les validations d'exercices du patient (récentes d'abord). */
export async function getProgressHistory(patientId: string): Promise<ProgressTracking[]> {
  const { data, error } = await supabase
    .from('progress_tracking')
    .select('*')
    .eq('patient_id', patientId)
    .order('scheduled_date', { ascending: false })
  if (error) throw error
  return data as ProgressTracking[]
}

/** Validations du jour (pour calculer l'avancement de la séance). */
export async function getTodayProgress(patientId: string): Promise<ProgressTracking[]> {
  const today = new Date().toISOString().split('T')[0]
  const { data, error } = await supabase
    .from('progress_tracking')
    .select('*')
    .eq('patient_id', patientId)
    .eq('scheduled_date', today)
  if (error) throw error
  return data as ProgressTracking[]
}

export async function getPatientAdherence(patientId: string): Promise<PatientAdherence[]> {
  const { data, error } = await supabase
    .from('patient_adherence')
    .select('*')
    .eq('patient_id', patientId)
  if (error) throw error
  return data as PatientAdherence[]
}

/** Adhérence de tous les patients du praticien (RLS limite à ses patients). */
export async function getAllAdherence(): Promise<PatientAdherence[]> {
  const { data, error } = await supabase.from('patient_adherence').select('*')
  if (error) throw error
  return data as PatientAdherence[]
}

export interface PainAlert {
  patient_id: string
  scheduled_date: string
  pain_level: number
}

/** Alertes douleur élevée (≥ threshold) récentes — pour le dashboard praticien. */
export async function getRecentPainAlerts(threshold = 7, sinceDays = 14): Promise<PainAlert[]> {
  const since = new Date(Date.now() - sinceDays * 86400000).toISOString().split('T')[0]
  const { data, error } = await supabase
    .from('progress_tracking')
    .select('patient_id, scheduled_date, pain_level')
    .gte('pain_level', threshold)
    .gte('scheduled_date', since)
    .order('scheduled_date', { ascending: false })
  if (error) throw error
  return (data ?? []) as PainAlert[]
}
