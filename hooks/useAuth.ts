import { useAuthStore } from '@/stores/authStore'
import { signOut } from '@/services/auth.service'

export function useAuth() {
  const { session, role } = useAuthStore()

  const handleSignOut = async () => {
    // On vide le store quoi qu'il arrive : même si l'appel réseau Supabase
    // échoue (session déjà expirée, hors-ligne…), l'UI doit revenir au login.
    try {
      await signOut()
    } finally {
      useAuthStore.getState().signOut()
    }
  }

  return {
    session,
    role,
    isAuthenticated: !!session,
    isPractitioner: role === 'practitioner',
    isPatient: role === 'patient',
    userId: session?.user.id ?? null,
    signOut: handleSignOut,
  }
}
