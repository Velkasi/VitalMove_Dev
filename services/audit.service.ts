// Journalisation RGPD — écrit dans audit_logs via la fonction SECURITY DEFINER log_audit.
// Best-effort : un échec d'audit ne doit jamais casser l'action métier.
import { supabase } from './supabase'

export async function logAudit(
  action: string,
  tableName?: string,
  recordId?: string,
  metadata?: Record<string, unknown>
): Promise<void> {
  try {
    await supabase.rpc('log_audit' as never, {
      p_action: action,
      p_table_name: tableName ?? null,
      p_record_id: recordId ?? null,
      p_metadata: metadata ?? null,
    } as never)
  } catch {
    // silencieux : l'audit ne bloque pas le parcours utilisateur
  }
}
