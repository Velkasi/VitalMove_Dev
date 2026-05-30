# Goal 4 — Application praticien (hors design VitalMove)

## Prompt `/goal` (à copier)

```
Implémente le Goal 4 (App praticien) du spec
docs/superpowers/specs/2026-05-30-vitalmove-implementation-design.md.

Le design VitalMove ne couvre PAS le côté praticien : conçois ces écrans en réutilisant le design
system du Goal 1 (mêmes atoms, thème sérénité+sauge, accessibilité). Branche sur les services/hooks
existants (patients, exercises, programs, schedule, videos).

À livrer :
- Dashboard app/(practitioner)/index.tsx : patients actifs, adhérence (vue patient_adherence),
  alertes douleur élevée.
- Patients : liste, fiche patient (programmes attribués, progression, douleur), création/invitation
  via edge function invite-patient (magic link).
- Exercices : CRUD + upload vidéo (VideoUploader -> bucket privé exercise-videos).
- Programmes : CRUD, ordre des exercices (ExerciseOrderList), attribution à un patient +
  génération du planning (schedule_entries).
- Planning : calendrier hebdo (WeekCalendar).

Respecte les écrans déjà esquissés dans app/(practitioner)/. Sécurité RLS déjà en place : un
praticien ne voit que ses patients/exercices/programmes. Loading = Skeleton, vide = EmptyState,
erreurs = Toast.
```

## Critères d'acceptation

- Un praticien crée un exercice (avec vidéo), crée un programme l'incluant, l'attribue à un patient
  avec date de début → `schedule_entries` générés.
- Le patient (Goal 3) voit ce programme dans son app.
- Dashboard affiche l'adhérence réelle par patient (vue `patient_adherence`).
- Invitation patient envoie un magic link (edge function `invite-patient`).

## Notes

- Cohérence visuelle avec le côté patient : mêmes Card/Button/Tag, mêmes rayons/ombres.
- L'upload vidéo doit cibler le dossier `{practitioner_id}/...` du bucket privé (RLS storage).
