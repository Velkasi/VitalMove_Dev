import { supabase } from './supabase'
import { generateScheduleEntries } from './schedule.service'
import type { Program, ProgramDetail, PatientProgram, PatientProgramDetail } from '@/types/app.types'

export interface ProgramExerciseInput {
  exercise_id: string
  sort_order: number
  sets?: number | null
  repetitions?: number | null
  hold_seconds?: number | null
  rest_seconds?: number | null
  instructions?: string | null
}

/** Programme détaillé (avec ses exercices ordonnés). */
export async function getProgram(id: string): Promise<ProgramDetail> {
  const { data, error } = await supabase
    .from('programs')
    .select('*, program_exercises(*, exercises(*, videos(*)))')
    .eq('id', id)
    .single()
  if (error) throw error
  return data as ProgramDetail
}

/** Crée un programme + ses exercices (program_exercises). */
export async function createProgram(params: {
  practitionerId: string
  title: string
  description?: string | null
  objective?: string | null
  durationWeeks?: number | null
  frequencyPerWeek?: number | null
  exercises: ProgramExerciseInput[]
}): Promise<Program> {
  const { data: program, error } = await supabase
    .from('programs')
    .insert({
      practitioner_id: params.practitionerId,
      title: params.title,
      description: params.description ?? null,
      objective: params.objective ?? null,
      duration_weeks: params.durationWeeks ?? null,
      frequency_per_week: params.frequencyPerWeek ?? null,
    })
    .select()
    .single()
  if (error) throw error

  if (params.exercises.length > 0) {
    const rows = params.exercises.map((e) => ({ program_id: program.id, ...e }))
    const { error: peError } = await supabase.from('program_exercises').insert(rows)
    if (peError) throw peError
  }
  return program as Program
}

export async function updateProgram(id: string, updates: Partial<Program>): Promise<Program> {
  const { data, error } = await supabase
    .from('programs')
    .update(updates as never)
    .eq('id', id)
    .select()
    .single()
  if (error) throw error
  return data as Program
}

export async function deleteProgram(id: string): Promise<void> {
  const { error } = await supabase.from('programs').delete().eq('id', id)
  if (error) throw error
}

/** Programme actif du patient avec ses exercices (program_exercises → exercises). */
export async function getActivePatientProgram(
  patientId: string
): Promise<PatientProgramDetail | null> {
  const { data, error } = await supabase
    .from('patient_programs')
    .select('*, programs(*, program_exercises(*, exercises(*, videos(*))))')
    .eq('patient_id', patientId)
    .eq('status', 'active')
    .order('start_date', { ascending: false })
    .limit(1)
    .maybeSingle()
  if (error) throw error
  return data as PatientProgramDetail | null
}

export async function getPrograms(): Promise<Program[]> {
  const { data, error } = await supabase
    .from('programs')
    .select('*, program_exercises(*, exercises(*))')
    .order('title')
  if (error) throw error
  return data as Program[]
}

export async function getPatientPrograms(patientId: string): Promise<PatientProgram[]> {
  const { data, error } = await supabase
    .from('patient_programs')
    .select('*, programs(*)')
    .eq('patient_id', patientId)
    .order('start_date', { ascending: false })
  if (error) throw error
  return data as PatientProgram[]
}

export async function assignProgram(params: {
  patientId: string
  programId: string
  startDate: string
  endDate?: string
}): Promise<PatientProgram> {
  const { data, error } = await supabase
    .from('patient_programs')
    .insert({
      patient_id: params.patientId,
      program_id: params.programId,
      start_date: params.startDate,
      end_date: params.endDate ?? null,
      status: 'active',
    })
    .select()
    .single()
  if (error) throw error
  return data as PatientProgram
}

/**
 * Attribue un programme à un patient ET génère son planning (schedule_entries),
 * en lisant durée/fréquence du programme. Renvoie l'attribution + le nb de séances créées.
 */
export async function assignProgramWithSchedule(params: {
  patientId: string
  programId: string
  startDate: string
  endDate?: string
}): Promise<{ patientProgram: PatientProgram; sessions: number }> {
  const { data: program, error: progErr } = await supabase
    .from('programs')
    .select('duration_weeks, frequency_per_week')
    .eq('id', params.programId)
    .single()
  if (progErr) throw progErr

  const patientProgram = await assignProgram(params)

  const sessions = await generateScheduleEntries({
    patientId: params.patientId,
    patientProgramId: patientProgram.id,
    startDate: params.startDate,
    weeks: program.duration_weeks ?? 4,
    frequency: program.frequency_per_week ?? 3,
  })
  return { patientProgram, sessions }
}
