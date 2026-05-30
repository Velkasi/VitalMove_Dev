import { supabase } from './supabase'
import type { ScheduleEntry } from '@/types/app.types'

const isoDate = (d: Date) => d.toISOString().split('T')[0]

/** Jours de séance (0=lundi … 6=dimanche) répartis sur la semaine selon la fréquence. */
export function sessionWeekdays(frequency: number): number[] {
  const f = Math.max(1, Math.min(7, frequency))
  const days = new Set<number>()
  for (let i = 0; i < f; i++) days.add(Math.round((i * 7) / f) % 7)
  return [...days].sort((a, b) => a - b)
}

/**
 * Génère les schedule_entries d'un programme attribué : `weeks` semaines,
 * `frequency` séances/semaine, à partir de startDate (jours hors séance = repos, non insérés).
 */
export async function generateScheduleEntries(params: {
  patientId: string
  patientProgramId: string
  startDate: string // YYYY-MM-DD
  weeks: number
  frequency: number
}): Promise<number> {
  const sessionDays = new Set(sessionWeekdays(params.frequency))
  const start = new Date(params.startDate + 'T00:00:00')
  const totalDays = Math.max(1, params.weeks) * 7
  const rows: Array<
    Pick<ScheduleEntry, 'patient_id' | 'patient_program_id' | 'scheduled_date' | 'day_of_week' | 'is_rest_day'>
  > = []

  for (let i = 0; i < totalDays; i++) {
    const d = new Date(start.getTime() + i * 86400000)
    const dow = (d.getDay() + 6) % 7 // 0 = lundi
    if (sessionDays.has(dow)) {
      rows.push({
        patient_id: params.patientId,
        patient_program_id: params.patientProgramId,
        scheduled_date: isoDate(d),
        day_of_week: dow,
        is_rest_day: false,
      })
    }
  }
  if (rows.length === 0) return 0
  const { error } = await supabase.from('schedule_entries').insert(rows)
  if (error) throw error
  return rows.length
}

export async function getTodaySchedule(patientId: string): Promise<ScheduleEntry[]> {
  const today = new Date().toISOString().split('T')[0]
  const { data, error } = await supabase
    .from('schedule_entries')
    .select('*')
    .eq('patient_id', patientId)
    .eq('scheduled_date', today)
  if (error) throw error
  return data as ScheduleEntry[]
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
  return data as ScheduleEntry[]
}
