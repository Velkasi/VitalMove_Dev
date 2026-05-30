import type { Session } from '@supabase/supabase-js'

export type UserRole = 'practitioner' | 'patient'

export interface AppUser {
  id: string
  email: string
  role: UserRole
}

export interface Practitioner {
  id: string
  full_name: string
  specialty: string | null
  rpps_number: string | null
  phone: string | null
  clinic_name: string | null
  created_at: string
  updated_at: string
}

export interface Patient {
  id: string
  practitioner_id: string
  full_name: string
  birth_date: string | null
  email: string
  phone: string | null
  pathology: string | null
  notes: string | null
  is_active: boolean
  emergency_contact_name: string | null
  emergency_contact_phone: string | null
  created_at: string
  updated_at: string
}

export interface Exercise {
  id: string
  practitioner_id: string
  title: string
  description: string | null
  body_part: string | null
  difficulty: number | null
  duration_seconds: number | null
  thumbnail_url: string | null
  is_public: boolean
  created_at: string
  updated_at: string
  videos?: Video[]
}

export interface Video {
  id: string
  exercise_id: string
  storage_path: string
  label: string | null
  duration_seconds: number | null
  file_size_bytes: number | null
  mime_type: string
  sort_order: number
  created_at: string
}

export interface Program {
  id: string
  practitioner_id: string
  title: string
  description: string | null
  objective: string | null
  duration_weeks: number | null
  frequency_per_week: number | null
  is_template: boolean
  created_at: string
  updated_at: string
  exercises?: ProgramExercise[]
}

export interface ProgramExercise {
  id: string
  program_id: string
  exercise_id: string
  sort_order: number
  sets: number | null
  repetitions: number | null
  hold_seconds: number | null
  rest_seconds: number | null
  instructions: string | null
  created_at: string
  exercise?: Exercise
}

export interface PatientProgram {
  id: string
  patient_id: string
  program_id: string
  start_date: string
  end_date: string | null
  status: 'active' | 'paused' | 'completed' | 'cancelled'
  practitioner_notes: string | null
  created_at: string
  updated_at: string
  program?: Program
}

// Formes "détail" telles que renvoyées par Supabase avec embeds imbriqués
// (les clés correspondent aux noms de tables : `programs`, `program_exercises`, `exercises`).
export interface ProgramExerciseDetail extends ProgramExercise {
  exercises?: Exercise
}

export interface ProgramDetail extends Program {
  program_exercises?: ProgramExerciseDetail[]
}

export interface PatientProgramDetail extends PatientProgram {
  programs?: ProgramDetail
}

export interface ScheduleEntry {
  id: string
  patient_id: string
  patient_program_id: string
  scheduled_date: string
  day_of_week: number | null
  is_rest_day: boolean
  notes: string | null
  created_at: string
}

export interface ProgressTracking {
  id: string
  patient_id: string
  patient_program_id: string
  program_exercise_id: string
  scheduled_date: string
  completed_at: string | null
  sets_completed: number | null
  pain_level: number | null
  difficulty_felt: number | null
  patient_notes: string | null
  video_watch_percent: number | null
  created_at: string
}

export interface Medication {
  id: string
  patient_id: string
  name: string
  dose: string | null
  schedule_time: string | null
  active: boolean
  created_at: string
  updated_at: string
  intakes?: MedicationIntake[]
}

export interface MedicationIntake {
  id: string
  medication_id: string
  intake_date: string
  taken_at: string
}

export interface Appointment {
  id: string
  patient_id: string
  practitioner_id: string
  scheduled_at: string
  place: string | null
  status: 'scheduled' | 'completed' | 'cancelled'
  notes: string | null
  created_at: string
  updated_at: string
}

export interface PatientAdherence {
  patient_id: string
  program_id: string
  patient_name: string
  program_title: string
  total_sessions: number
  completed_sessions: number
  adherence_percent: number
}

// Réponse de l'Edge Function generate-video-url
export interface SignedVideoUrlResponse {
  signedUrl: string
  expiresAt: string
}

export { Session }
