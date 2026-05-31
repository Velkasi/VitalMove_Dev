-- Migration — VitalMove (Goal 5 : transverse)
-- Date : 2026-05-31
-- Description : token push patient + journalisation RGPD (audit_logs via fonction definer).

-- Notifications : token Expo Push stocké côté patient.
alter table patients add column if not exists push_token text;

-- audit_logs : RLS activée. Les clients n'insèrent jamais directement ;
-- l'écriture passe par log_audit (SECURITY DEFINER). Sans policy → accès direct bloqué.
alter table audit_logs enable row level security;

create or replace function public.log_audit(
  p_action text,
  p_table_name text default null,
  p_record_id uuid default null,
  p_metadata jsonb default null
)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.audit_logs (user_id, action, table_name, record_id, metadata)
  values (auth.uid(), p_action, p_table_name, p_record_id, p_metadata);
end;
$$;

revoke all on function public.log_audit(text, text, uuid, jsonb) from public, anon;
grant execute on function public.log_audit(text, text, uuid, jsonb) to authenticated;

-- ─────────────────────────────────────────────────────────────────────────────
-- CRON (à activer côté ops — nécessite la service_role key, non versionnée) :
--   select cron.schedule('vm-reminder-morning', '0 8 * * *', $$
--     select net.http_post(
--       url := 'https://<ref>.supabase.co/functions/v1/send-exercise-reminder?type=morning',
--       headers := jsonb_build_object('Authorization', 'Bearer <SERVICE_ROLE_KEY>'));
--   $$);
--   select cron.schedule('vm-reminder-evening', '0 19 * * *', $$
--     select net.http_post(
--       url := 'https://<ref>.supabase.co/functions/v1/send-exercise-reminder?type=evening',
--       headers := jsonb_build_object('Authorization', 'Bearer <SERVICE_ROLE_KEY>'));
--   $$);
