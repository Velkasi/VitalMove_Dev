import { create } from 'zustand'
import type { Session } from '@supabase/supabase-js'
import type { UserRole } from '@/types/app.types'
import { extractRole } from '@/services/auth.service'

interface AuthStore {
  session: Session | null
  role: UserRole | null
  setSession: (session: Session | null) => void
  signOut: () => void
}

export const useAuthStore = create<AuthStore>((set) => ({
  session: null,
  role: null,

  setSession: (session) => {
    const role = extractRole(session?.user ?? null)
    set({ session, role })
  },

  signOut: () => {
    set({ session: null, role: null })
  },
}))
