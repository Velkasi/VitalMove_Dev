// TODO: Lecture du planning patient
import { supabase } from './supabase'
import type { ScheduleEntry } from '@/types/app.types'

export async function getTodaySchedule(patientId: string): Promise<ScheduleEntry[]> {
  const today = new Date().toISOString().split('T')[0]
  const { data, error } = await supabase
    .from('schedule_entries')
    .select('*')
    .eq('patient_id', patientId)
    .eq('scheduled_date', today)
  if (error) throw error
  return data
}

export async function getSchedule(patientId: string, from: string, to: string): Promise<ScheduleEntry[]> {
  const { data, error } = await supabase
    .from('schedule_entries')
    .select('*')
    .eq('patient_id', patientId)
    .gte('scheduled_date', from)
    .lte('scheduled_date', to)
    .order('scheduled_date')
  if (error) throw error
  return data
}
