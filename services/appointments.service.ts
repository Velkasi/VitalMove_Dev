// Rendez-vous patient / praticien
import { supabase } from './supabase'
import type { Appointment } from '@/types/app.types'

export async function getPatientAppointments(patientId: string): Promise<Appointment[]> {
  const { data, error } = await supabase
    .from('appointments')
    .select('*')
    .eq('patient_id', patientId)
    .order('scheduled_at', { ascending: true })
  if (error) throw error
  return data as Appointment[]
}

export async function getUpcomingAppointment(patientId: string): Promise<Appointment | null> {
  const { data, error } = await supabase
    .from('appointments')
    .select('*')
    .eq('patient_id', patientId)
    .eq('status', 'scheduled')
    .gte('scheduled_at', new Date().toISOString())
    .order('scheduled_at', { ascending: true })
    .limit(1)
    .maybeSingle()
  if (error) throw error
  return data as Appointment | null
}

export async function createAppointment(appointment: {
  patientId: string
  practitionerId: string
  scheduledAt: string
  place?: string
  notes?: string
}): Promise<Appointment> {
  const { data, error } = await supabase
    .from('appointments')
    .insert({
      patient_id: appointment.patientId,
      practitioner_id: appointment.practitionerId,
      scheduled_at: appointment.scheduledAt,
      place: appointment.place ?? null,
      notes: appointment.notes ?? null,
    })
    .select()
    .single()
  if (error) throw error
  return data as Appointment
}

export async function updateAppointment(
  id: string,
  updates: Partial<Pick<Appointment, 'scheduled_at' | 'place' | 'status' | 'notes'>>
): Promise<Appointment> {
  const { data, error } = await supabase
    .from('appointments')
    .update(updates as never)
    .eq('id', id)
    .select()
    .single()
  if (error) throw error
  return data as Appointment
}

export async function cancelAppointment(id: string): Promise<void> {
  const { error } = await supabase
    .from('appointments')
    .update({ status: 'cancelled' })
    .eq('id', id)
  if (error) throw error
}
