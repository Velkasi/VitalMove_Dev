-- Migration — VitalMove (Goal 4 : app praticien)
-- Date : 2026-05-31
-- Description : policies d'écriture manquantes pour le praticien (program_exercises,
--   schedule_entries) + vue patient_adherence en security_invoker (respect RLS).

-- program_exercises : le praticien gère les exercices de SES programmes.
drop policy if exists "program_exercises_practitioner_write" on program_exercises;
create policy "program_exercises_practitioner_write" on program_exercises
  for all
  using (
    exists (
      select 1 from programs p
      where p.id = program_exercises.program_id
      and p.practitioner_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from programs p
      where p.id = program_exercises.program_id
      and p.practitioner_id = (select auth.uid())
    )
  );

-- schedule_entries : le praticien planifie pour SES patients (le patient garde la lecture).
drop policy if exists "schedule_entries_practitioner_write" on schedule_entries;
create policy "schedule_entries_practitioner_write" on schedule_entries
  for all
  using (
    exists (
      select 1 from patients pt
      where pt.id = schedule_entries.patient_id
      and pt.practitioner_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from patients pt
      where pt.id = schedule_entries.patient_id
      and pt.practitioner_id = (select auth.uid())
    )
  );

-- videos : le praticien gère les vidéos de SES exercices.
drop policy if exists "videos_practitioner_write" on videos;
create policy "videos_practitioner_write" on videos
  for all
  using (
    exists (
      select 1 from exercises e
      where e.id = videos.exercise_id
      and e.practitioner_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from exercises e
      where e.id = videos.exercise_id
      and e.practitioner_id = (select auth.uid())
    )
  );

-- La vue d'adhérence respecte désormais la RLS des tables sous-jacentes.
alter view public.patient_adherence set (security_invoker = on);
