import { useAuthStore } from '@/stores/authStore'
import { signOut } from '@/services/auth.service'

export function useAuth() {
  const { session, role } = useAuthStore()

  const handleSignOut = async () => {
    await signOut()
    useAuthStore.getState().signOut()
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
