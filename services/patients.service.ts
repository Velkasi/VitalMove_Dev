// TODO: CRUD patients — côté praticien
import { supabase } from './supabase'
import type { Patient } from '@/types/app.types'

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

export async function deactivatePatient(id: string): Promise<void> {
  const { error } = await supabase
    .from('patients')
    .update({ is_active: false })
    .eq('id', id)
  if (error) throw error
}
