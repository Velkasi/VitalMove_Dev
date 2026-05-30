import { useAuthStore } from '@/stores/authStore'

/** Identifiant du patient connecté (= auth.uid, cf. RLS patient_id = auth.uid()). */
export function usePatientId(): string {
  return useAuthStore((s) => s.session?.user?.id) ?? ''
}
