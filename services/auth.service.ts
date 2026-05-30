import { supabase } from './supabase'
import type { UserRole } from '@/types/app.types'

export async function signInWithEmail(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw error
  return data
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

export async function registerPractitioner(params: {
  email: string
  password: string
  fullName: string
  specialty?: string
}) {
  const { data, error } = await supabase.auth.signUp({
    email: params.email,
    password: params.password,
    options: {
      data: {
        role: 'practitioner' as UserRole,
        full_name: params.fullName,
        specialty: params.specialty ?? null,
      },
    },
  })
  if (error) throw error

  // Le profil praticien est créé automatiquement par le trigger DB
  // `handle_new_practitioner` (migration auto_create_practitioner_profile),
  // qui lit role/full_name/specialty depuis le metadata — pas d'insert client
  // (la RLS bloquerait l'insert tant que la session n'est pas confirmée).
  return data
}

export async function sendPasswordReset(email: string) {
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: 'vitalmove://reset-password',
  })
  if (error) throw error
}

export async function getSession() {
  const { data, error } = await supabase.auth.getSession()
  if (error) throw error
  return data.session
}

/** Détermine le rôle depuis les métadonnées user */
export function extractRole(user: { user_metadata?: Record<string, unknown> } | null): UserRole | null {
  const role = user?.user_metadata?.['role']
  if (role === 'practitioner' || role === 'patient') return role
  return null
}
