# Goal 2 — Migration backend (combler les écarts)

## Prompt `/goal` (à copier)

```
Implémente le Goal 2 (Migration backend) du spec
docs/superpowers/specs/2026-05-30-vitalmove-implementation-design.md.

Objectif : aligner le schéma Supabase sur les besoins du design patient. Trois écarts à combler
(médicaments, contact d'urgence, rendez-vous), à intégrer comme une VRAIE migration.

À livrer :
1. Nouvelle migration supabase/migrations/<date>_patient_design_gaps.sql :
   - Table medications (id, patient_id fk -> patients, name, dose, schedule_time, active,
     created_at).
   - Table medication_intakes (id, medication_id fk, intake_date, taken_at).
   - Ajout colonnes patients.emergency_contact_name, patients.emergency_contact_phone.
   - Table appointments (id, patient_id fk, practitioner_id fk, scheduled_at timestamptz,
     place text, status text check, notes text, created_at).
   - RLS sur medications/medication_intakes/appointments : patient lit/écrit les siennes ;
     praticien lit/écrit celles de ses patients (réutiliser le helper is_my_patient).
   - Triggers updated_at si pertinent.
2. Régénérer types/database.types.ts (supabase gen types typescript --linked, ou via MCP supabase).
3. Compléter types/app.types.ts (interfaces Medication, MedicationIntake, Appointment + champs
   emergency_* sur Patient).
4. services/medications.service.ts + services/appointments.service.ts (async, throw sur erreur).
5. hooks/useMedications.ts + hooks/useAppointments.ts (React Query v5).
6. Entrées correspondantes dans lib/queryKeys.ts.

Sécurité : RLS obligatoire sur toute nouvelle table (données de santé / RGPD). Jamais de
service_role côté client. Suivre le style de la migration existante 20260406_initial_schema.sql.
```

## Critères d'acceptation

- Migration s'applique sans erreur (`supabase db push` ou MCP `apply_migration`).
- `supabase gen types` régénère `database.types.ts` avec les nouvelles tables.
- Un patient ne peut lire que ses médicaments/RDV ; un praticien ceux de ses patients (RLS testée).
- Services + hooks compilent et exposent les opérations CRUD nécessaires aux écrans patient.

## Notes

- Vérifier les advisors Supabase après migration (`get_advisors`) pour les warnings RLS/perf.
- Prévoir des seeds de démo (Marguerite : 3 médicaments, 1 RDV, contact « Julien (fils) »).
