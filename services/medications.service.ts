// Médicaments + suivi des prises — côté patient et praticien
import { supabase } from './supabase'
import type { Medication, MedicationIntake } from '@/types/app.types'

export async function getMedications(patientId: string): Promise<Medication[]> {
  const { data, error } = await supabase
    .from('medications')
    .select('*, intakes:medication_intakes(*)')
    .eq('patient_id', patientId)
    .eq('active', true)
    .order('schedule_time')
  if (error) throw error
  return data as Medication[]
}

export async function createMedication(medication: {
  patientId: string
  name: string
  dose?: string
  scheduleTime?: string
}): Promise<Medication> {
  const { data, error } = await supabase
    .from('medications')
    .insert({
      patient_id: medication.patientId,
      name: medication.name,
      dose: medication.dose ?? null,
      schedule_time: medication.scheduleTime ?? null,
    })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function updateMedication(
  id: string,
  updates: Partial<Pick<Medication, 'name' | 'dose' | 'schedule_time' | 'active'>>
): Promise<Medication> {
  const { data, error } = await supabase
    .from('medications')
    .update(updates)
    .eq('id', id)
    .select()
    .single()
  if (error) throw error
  return data
}

export async function deleteMedication(id: string): Promise<void> {
  const { error } = await supabase.from('medications').delete().eq('id', id)
  if (error) throw error
}

// Marque la prise du jour (idempotent via contrainte unique medication_id + intake_date)
export async function logIntake(
  medicationId: string,
  intakeDate: string
): Promise<MedicationIntake> {
  const { data, error } = await supabase
    .from('medication_intakes')
    .upsert(
      { medication_id: medicationId, intake_date: intakeDate },
      { onConflict: 'medication_id,intake_date' }
    )
    .select()
    .single()
  if (error) throw error
  return data
}

// Annule la prise du jour
export async function removeIntake(medicationId: string, intakeDate: string): Promise<void> {
  const { error } = await supabase
    .from('medication_intakes')
    .delete()
    .eq('medication_id', medicationId)
    .eq('intake_date', intakeDate)
  if (error) throw error
}
