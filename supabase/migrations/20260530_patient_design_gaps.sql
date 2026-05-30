-- Migration — Kine_SaaS_POC
-- Date : 2026-05-30
-- Description : Écarts design patient VitalMove — medications, medication_intakes,
--               contact d'urgence sur patients, appointments + RLS + triggers + seeds démo.

-- ============================================================
-- PATIENTS — contact d'urgence
-- ============================================================
alter table patients
  add column if not exists emergency_contact_name  text,
  add column if not exists emergency_contact_phone text;

-- ============================================================
-- MEDICATIONS (médicaments prescrits au patient)
-- ============================================================
create table medications (
  id            uuid primary key default uuid_generate_v4(),
  patient_id    uuid not null references patients(id) on delete cascade,
  name          text not null,
  dose          text,                          -- ex: '500 mg', '1 comprimé'
  schedule_time text,                           -- ex: '08:00', 'matin et soir'
  active        boolean default true not null,
  created_at    timestamptz default now() not null,
  updated_at    timestamptz default now() not null
);

create index idx_medications_patient on medications(patient_id);

-- ============================================================
-- MEDICATION_INTAKES (suivi des prises du jour)
-- ============================================================
create table medication_intakes (
  id            uuid primary key default uuid_generate_v4(),
  medication_id uuid not null references medications(id) on delete cascade,
  intake_date   date not null,
  taken_at      timestamptz default now() not null,
  unique(medication_id, intake_date)
);

create index idx_medication_intakes_medication on medication_intakes(medication_id);

-- ============================================================
-- APPOINTMENTS (rendez-vous patient / praticien)
-- ============================================================
create table appointments (
  id              uuid primary key default uuid_generate_v4(),
  patient_id      uuid not null references patients(id) on delete cascade,
  practitioner_id uuid not null references practitioners(id) on delete cascade,
  scheduled_at    timestamptz not null,
  place           text,
  status          text default 'scheduled' check (status in ('scheduled', 'completed', 'cancelled')),
  notes           text,
  created_at      timestamptz default now() not null,
  updated_at      timestamptz default now() not null
);

create index idx_appointments_patient on appointments(patient_id);
create index idx_appointments_practitioner on appointments(practitioner_id);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================
alter table medications enable row level security;
alter table medication_intakes enable row level security;
alter table appointments enable row level security;

-- MEDICATIONS : patient gère les siennes, praticien celles de ses patients
-- Note : (select auth.uid()) plutôt que auth.uid() pour éviter la ré-évaluation par ligne (initplan).
create policy "medications_access" on medications
  using (patient_id = (select auth.uid()) or is_my_patient(patient_id))
  with check (patient_id = (select auth.uid()) or is_my_patient(patient_id));

-- MEDICATION_INTAKES : accès via le médicament parent
create policy "medication_intakes_access" on medication_intakes
  using (
    exists (
      select 1 from medications m
      where m.id = medication_intakes.medication_id
      and (m.patient_id = (select auth.uid()) or is_my_patient(m.patient_id))
    )
  )
  with check (
    exists (
      select 1 from medications m
      where m.id = medication_intakes.medication_id
      and (m.patient_id = (select auth.uid()) or is_my_patient(m.patient_id))
    )
  );

-- APPOINTMENTS : patient voit/gère les siens, praticien ceux de ses patients
create policy "appointments_access" on appointments
  using (
    patient_id = (select auth.uid())
    or practitioner_id = (select auth.uid())
    or is_my_patient(patient_id)
  )
  with check (
    practitioner_id = (select auth.uid())
    or is_my_patient(patient_id)
  );

-- ============================================================
-- TRIGGERS updated_at
-- ============================================================
create trigger trg_medications_updated before update on medications
  for each row execute function update_updated_at();

create trigger trg_appointments_updated before update on appointments
  for each row execute function update_updated_at();

-- ============================================================
-- SEEDS DÉMO — Marguerite (3 médicaments, 1 RDV, contact « Julien (fils) »)
-- ============================================================
do $$
declare
  v_patient      uuid;
  v_practitioner uuid;
  v_med1         uuid;
begin
  select id, practitioner_id
    into v_patient, v_practitioner
  from patients
  where full_name ilike 'Marguerite%'
  order by created_at
  limit 1;

  if v_patient is null then
    return; -- pas de patient démo : on ne seed rien
  end if;

  update patients
     set emergency_contact_name  = coalesce(emergency_contact_name, 'Julien (fils)'),
         emergency_contact_phone = coalesce(emergency_contact_phone, '+33 6 12 34 56 78')
   where id = v_patient;

  if not exists (select 1 from medications where patient_id = v_patient) then
    insert into medications (patient_id, name, dose, schedule_time)
    values (v_patient, 'Doliprane', '500 mg', '08:00')
    returning id into v_med1;

    insert into medications (patient_id, name, dose, schedule_time)
    values
      (v_patient, 'Kardégic', '75 mg', '12:00'),
      (v_patient, 'Tahor', '20 mg', '20:00');

    -- prise du jour déjà effectuée pour le premier médicament
    insert into medication_intakes (medication_id, intake_date)
    values (v_med1, current_date)
    on conflict (medication_id, intake_date) do nothing;
  end if;

  if not exists (select 1 from appointments where patient_id = v_patient) then
    insert into appointments (patient_id, practitioner_id, scheduled_at, place, status, notes)
    values (
      v_patient,
      v_practitioner,
      now() + interval '3 days',
      'Cabinet — 12 rue des Lilas',
      'scheduled',
      'Bilan de mi-parcours'
    );
  end if;
end $$;
