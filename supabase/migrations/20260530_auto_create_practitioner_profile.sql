-- Migration — VitalMove
-- Date : 2026-05-30
-- Description : Création automatique du profil praticien à l'inscription.
--   Corrige le 401 sur POST /practitioners (l'insert client était bloqué par la RLS
--   tant que la session n'était pas confirmée). Le profil est désormais créé par un
--   trigger SECURITY DEFINER sur auth.users, qui lit role/full_name/specialty depuis
--   le user_metadata. Fonctionne que la confirmation email soit activée ou non.

create or replace function public.handle_new_practitioner()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if (new.raw_user_meta_data ->> 'role') = 'practitioner' then
    insert into public.practitioners (id, full_name, specialty)
    values (
      new.id,
      coalesce(nullif(new.raw_user_meta_data ->> 'full_name', ''), 'Praticien'),
      nullif(new.raw_user_meta_data ->> 'specialty', '')
    )
    on conflict (id) do nothing;
  end if;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_practitioner();

-- La fonction ne doit s'exécuter que via le trigger, jamais en RPC direct.
revoke all on function public.handle_new_practitioner() from public, anon, authenticated;
