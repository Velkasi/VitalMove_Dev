-- Migration initiale — Kine_SaaS_POC
-- Date : 2026-04-06
-- Description : Schéma complet — practitioners, patients, exercises, videos, programs, planning, progression, RLS, triggers, vues

-- Extensions
create extension if not exists "uuid-ossp";

-- ============================================================
-- PRACTITIONERS
-- ============================================================
create table practitioners (
  id            uuid primary key references auth.users(id) on delete cascade,
  full_name     text not null,
  specialty     text,                          -- 'kinesitherapie', 'medecine', etc.
  rpps_number   text unique,                   -- Numéro RPPS (France)
  phone         text,
  clinic_name   text,
  created_at    timestamptz default now() not null,
  updated_at    timestamptz default now() not null
);

-- ============================================================
-- PATIENTS
-- ============================================================
create table patients (
  id               uuid primary key references auth.users(id) on delete cascade,
  practitioner_id  uuid not null references practitioners(id) on delete restrict,
  full_name        text not null,
  birth_date       date,
  email            text not null,
  phone            text,
  pathology        text,                       -- Description libre de la pathologie
  notes            text,                       -- Notes praticien (privées)
  is_active        boolean default true not null,
  created_at       timestamptz default now() not null,
  updated_at       timestamptz default now() not null
);

create index idx_patients_practitioner on patients(practitioner_id);

-- ============================================================
-- EXERCISES
-- ============================================================
create table exercises (
  id               uuid primary key default uuid_generate_v4(),
  practitioner_id  uuid not null references practitioners(id) on delete cascade,
  title            text not null,
  description      text,
  body_part        text,                       -- 'épaule', 'genou', 'dos', etc.
  difficulty       smallint check (difficulty between 1 and 5),
  duration_seconds integer,
  thumbnail_url    text,                       -- URL publique bucket thumbnails
  is_public        boolean default false,      -- Partage entre praticiens (futur)
  created_at       timestamptz default now() not null,
  updated_at       timestamptz default now() not null
);

create index idx_exercises_practitioner on exercises(practitioner_id);

-- ============================================================
-- VIDEOS (plusieurs vidéos par exercice — angles différents)
-- ============================================================
create table videos (
  id            uuid primary key default uuid_generate_v4(),
  exercise_id   uuid not null references exercises(id) on delete cascade,
  storage_path  text not null,                 -- Chemin dans bucket exercise-videos
  label         text,                          -- 'Vue de face', 'Vue de côté'
  duration_seconds integer,
  file_size_bytes bigint,
  mime_type     text default 'video/mp4',
  sort_order    smallint default 0,
  created_at    timestamptz default now() not null
);

create index idx_videos_exercise on videos(exercise_id);

-- ============================================================
-- PROGRAMS
-- ============================================================
create table programs (
  id               uuid primary key default uuid_generate_v4(),
  practitioner_id  uuid not null references practitioners(id) on delete cascade,
  title            text not null,
  description      text,
  objective        text,                       -- Objectif thérapeutique
  duration_weeks   smallint,
  frequency_per_week smallint,
  is_template      boolean default false,      -- Programme modèle réutilisable
  created_at       timestamptz default now() not null,
  updated_at       timestamptz default now() not null
);

create index idx_programs_practitioner on programs(practitioner_id);

-- ============================================================
-- PROGRAM_EXERCISES (exercices dans un programme + ordre + sets)
-- ============================================================
create table program_exercises (
  id              uuid primary key default uuid_generate_v4(),
  program_id      uuid not null references programs(id) on delete cascade,
  exercise_id     uuid not null references exercises(id) on delete restrict,
  sort_order      smallint default 0 not null,
  sets            smallint default 1,
  repetitions     smallint,
  hold_seconds    smallint,                    -- Durée de maintien (étirements)
  rest_seconds    smallint default 30,
  instructions    text,                        -- Instructions spécifiques pour ce programme
  created_at      timestamptz default now() not null,
  unique(program_id, exercise_id)
);

-- ============================================================
-- PATIENT_PROGRAMS (attribution d'un programme à un patient)
-- ============================================================
create table patient_programs (
  id              uuid primary key default uuid_generate_v4(),
  patient_id      uuid not null references patients(id) on delete cascade,
  program_id      uuid not null references programs(id) on delete restrict,
  start_date      date not null,
  end_date        date,
  status          text default 'active' check (status in ('active', 'paused', 'completed', 'cancelled')),
  practitioner_notes text,
  created_at      timestamptz default now() not null,
  updated_at      timestamptz default now() not null
);

create index idx_patient_programs_patient on patient_programs(patient_id);
create index idx_patient_programs_program on patient_programs(program_id);

-- ============================================================
-- SCHEDULE_ENTRIES (planning quotidien)
-- ============================================================
create table schedule_entries (
  id                 uuid primary key default uuid_generate_v4(),
  patient_id         uuid not null references patients(id) on delete cascade,
  patient_program_id uuid not null references patient_programs(id) on delete cascade,
  scheduled_date     date not null,
  day_of_week        smallint check (day_of_week between 0 and 6),  -- 0=lundi
  is_rest_day        boolean default false,
  notes              text,
  created_at         timestamptz default now() not null
);

create index idx_schedule_patient_date on schedule_entries(patient_id, scheduled_date);

-- ============================================================
-- PROGRESS_TRACKING (validation des exercices par le patient)
-- ============================================================
create table progress_tracking (
  id                   uuid primary key default uuid_generate_v4(),
  patient_id           uuid not null references patients(id) on delete cascade,
  patient_program_id   uuid not null references patient_programs(id) on delete cascade,
  program_exercise_id  uuid not null references program_exercises(id) on delete cascade,
  scheduled_date       date not null,
  completed_at         timestamptz,
  sets_completed       smallint,
  pain_level           smallint check (pain_level between 0 and 10),  -- EVA
  difficulty_felt      smallint check (difficulty_felt between 1 and 5),
  patient_notes        text,
  video_watch_percent  smallint check (video_watch_percent between 0 and 100),
  created_at           timestamptz default now() not null
);

create index idx_progress_patient_date on progress_tracking(patient_id, scheduled_date);
create index idx_progress_program on progress_tracking(patient_program_id);

-- ============================================================
-- AUDIT_LOGS (traçabilité RGPD)
-- ============================================================
create table audit_logs (
  id          uuid primary key default uuid_generate_v4(),
  user_id     uuid references auth.users(id),
  action      text not null,               -- 'view_patient', 'update_program', etc.
  table_name  text,
  record_id   uuid,
  metadata    jsonb,
  ip_address  inet,
  created_at  timestamptz default now() not null
);

create index idx_audit_created on audit_logs(created_at desc);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

-- Activer RLS sur toutes les tables
alter table practitioners enable row level security;
alter table patients enable row level security;
alter table exercises enable row level security;
alter table videos enable row level security;
alter table programs enable row level security;
alter table program_exercises enable row level security;
alter table patient_programs enable row level security;
alter table schedule_entries enable row level security;
alter table progress_tracking enable row level security;

-- Helper : récupérer le rôle depuis les métadonnées JWT
create or replace function get_user_role()
returns text as $$
  select coalesce(auth.jwt() -> 'user_metadata' ->> 'role', '')
$$ language sql stable security definer;

-- Helper : vérifier si l'utilisateur courant est le praticien d'un patient
create or replace function is_my_patient(p_patient_id uuid)
returns boolean as $$
  select exists (
    select 1 from patients
    where id = p_patient_id
    and practitioner_id = auth.uid()
  )
$$ language sql stable security definer;

-- PRACTITIONERS : lecture et modification de son propre profil
create policy "practitioner_self" on practitioners
  using (id = auth.uid());

-- PATIENTS : praticien voit ses propres patients
create policy "patients_practitioner_select" on patients
  for select using (practitioner_id = auth.uid());

create policy "patients_practitioner_insert" on patients
  for insert with check (practitioner_id = auth.uid());

create policy "patients_practitioner_update" on patients
  for update using (practitioner_id = auth.uid());

-- PATIENTS : patient voit son propre profil
create policy "patients_self_select" on patients
  for select using (id = auth.uid());

-- EXERCISES : praticien gère ses exercices
create policy "exercises_practitioner" on exercises
  using (practitioner_id = auth.uid());

-- VIDEOS : accessible si on peut voir l'exercice parent
create policy "videos_via_exercise" on videos
  for select using (
    exists (
      select 1 from exercises e
      where e.id = videos.exercise_id
      and (e.practitioner_id = auth.uid() or is_my_patient(auth.uid()::uuid))
    )
  );

-- PROGRAMS : praticien gère ses programmes
create policy "programs_practitioner" on programs
  using (practitioner_id = auth.uid());

-- PROGRAM_EXERCISES : accessible via le programme parent
create policy "program_exercises_via_program" on program_exercises
  for select using (
    exists (
      select 1 from programs p
      where p.id = program_exercises.program_id
      and p.practitioner_id = auth.uid()
    )
  );

-- PATIENT_PROGRAMS : praticien gère les attributions de ses patients
create policy "patient_programs_practitioner" on patient_programs
  using (
    exists (
      select 1 from patients pt
      where pt.id = patient_programs.patient_id
      and pt.practitioner_id = auth.uid()
    )
  );

-- PATIENT_PROGRAMS : patient voit ses propres programmes attribués
create policy "patient_programs_self" on patient_programs
  for select using (patient_id = auth.uid());

-- PROGRESS_TRACKING : patient écrit et lit ses propres progrès
create policy "progress_patient_select" on progress_tracking
  for select using (patient_id = auth.uid() or is_my_patient(patient_id));

create policy "progress_patient_insert" on progress_tracking
  for insert with check (patient_id = auth.uid());

-- SCHEDULE_ENTRIES : patient voit son planning, praticien voit celui de ses patients
create policy "schedule_select" on schedule_entries
  for select using (patient_id = auth.uid() or is_my_patient(patient_id));

-- ============================================================
-- TRIGGERS updated_at
-- ============================================================

create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger trg_practitioners_updated before update on practitioners
  for each row execute function update_updated_at();

create trigger trg_patients_updated before update on patients
  for each row execute function update_updated_at();

create trigger trg_programs_updated before update on programs
  for each row execute function update_updated_at();

create trigger trg_patient_programs_updated before update on patient_programs
  for each row execute function update_updated_at();

-- ============================================================
-- VUES
-- ============================================================

-- Vue : taux d'adhérence par patient et programme
create view patient_adherence as
select
  pp.patient_id,
  pp.program_id,
  p.full_name as patient_name,
  pr.title as program_title,
  count(distinct se.scheduled_date) as total_sessions,
  count(distinct pt.scheduled_date) as completed_sessions,
  round(
    count(distinct pt.scheduled_date)::numeric /
    nullif(count(distinct se.scheduled_date), 0) * 100, 1
  ) as adherence_percent
from patient_programs pp
join patients p on p.id = pp.patient_id
join programs pr on pr.id = pp.program_id
left join schedule_entries se on se.patient_program_id = pp.id
left join progress_tracking pt on pt.patient_program_id = pp.id
  and pt.completed_at is not null
group by pp.patient_id, pp.program_id, p.full_name, pr.title;

-- ============================================================
-- STORAGE BUCKETS
-- ============================================================

-- Bucket vidéos privé (RLS)
insert into storage.buckets (id, name, public)
values ('exercise-videos', 'exercise-videos', false)
on conflict (id) do nothing;

-- Bucket thumbnails public
insert into storage.buckets (id, name, public)
values ('thumbnails', 'thumbnails', true)
on conflict (id) do nothing;

-- RLS storage : praticien peut uploader dans son propre dossier
create policy "videos_practitioner_upload" on storage.objects
  for insert with check (
    bucket_id = 'exercise-videos'
    and auth.uid()::text = (string_to_array(name, '/'))[1]
  );

create policy "videos_practitioner_select" on storage.objects
  for select using (
    bucket_id = 'exercise-videos'
    and (
      auth.uid()::text = (string_to_array(name, '/'))[1]
      or is_my_patient(auth.uid()::uuid)
    )
  );
