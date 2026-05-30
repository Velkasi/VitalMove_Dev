// TODO: CRUD programmes + attribution patients
import { supabase } from './supabase'
import type { Program, PatientProgram, PatientProgramDetail } from '@/types/app.types'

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
  return data
}

export async function getPatientPrograms(patientId: string): Promise<PatientProgram[]> {
  const { data, error } = await supabase
    .from('patient_programs')
    .select('*, programs(*)')
    .eq('patient_id', patientId)
    .order('start_date', { ascending: false })
  if (error) throw error
  return data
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
  return data
}
