// Lecture du profil praticien (côté patient : son kinésithérapeute).
import { supabase } from './supabase'
import type { Practitioner } from '@/types/app.types'

export async function getPractitioner(id: string): Promise<Practitioner> {
  const { data, error } = await supabase
    .from('practitioners')
    .select('*')
    .eq('id', id)
    .single()
  if (error) throw error
  return data
}
