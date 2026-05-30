// CRUD exercices — côté praticien
import { supabase } from './supabase'
import type { Exercise } from '@/types/app.types'

export async function getExercises(): Promise<Exercise[]> {
  const { data, error } = await supabase
    .from('exercises')
    .select('*, videos(*)')
    .order('title')
  if (error) throw error
  return data as Exercise[]
}

export async function getExercise(id: string): Promise<Exercise> {
  const { data, error } = await supabase
    .from('exercises')
    .select('*, videos(*)')
    .eq('id', id)
    .single()
  if (error) throw error
  return data as Exercise
}

export async function createExercise(
  exercise: Omit<Exercise, 'id' | 'created_at' | 'updated_at' | 'videos'>
): Promise<Exercise> {
  const { data, error } = await supabase
    .from('exercises')
    .insert(exercise as never)
    .select()
    .single()
  if (error) throw error
  return data as Exercise
}

export async function updateExercise(id: string, updates: Partial<Exercise>): Promise<Exercise> {
  const { data, error } = await supabase
    .from('exercises')
    .update(updates as never)
    .eq('id', id)
    .select()
    .single()
  if (error) throw error
  return data as Exercise
}

export async function deleteExercise(id: string): Promise<void> {
  const { error } = await supabase.from('exercises').delete().eq('id', id)
  if (error) throw error
}
