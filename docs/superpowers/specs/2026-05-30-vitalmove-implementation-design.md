# VitalMove — Plan d'action d'implémentation

_Design validé le 2026-05-30 — Kine_SaaS_POC_

## Contexte

Application de kinésithérapie pour seniors. Deux espaces : **patient** et **praticien**.
Le design de référence (handoff Claude Design, bundle `vitalmove/`) couvre **uniquement le
côté patient** : prototype iOS haute-fidélité, tons doux, grandes typos, transitions fondues,
attention forte à l'accessibilité senior.

Objectif de cet effort : **rendre l'app fonctionnelle** = UI fidèle au design VitalMove +
branchée sur le backend Supabase existant. Le côté praticien (non couvert par le design) est
décrit ici pour être construit ensuite, en réutilisant le même design system.

Exécution prévue via `/goal` (5 goals séquencés, voir §7).

## État des lieux

| Élément | État |
|---|---|
| Structure Expo Router (`(auth)` / `(practitioner)` / `(patient)`) | En place |
| Backend Supabase : 12 tables, RLS, vue `patient_adherence`, buckets, 3 edge functions | En place |
| Services / hooks / queryKeys / stores Zustand | Squelette en place |
| Écrans patient | Stubs `TODO` |
| Design system (`lib/constants.ts`) | Ne correspond pas au design VitalMove |

## Décisions de cadrage (validées)

- **Périmètre** : plan décrit pour patient **et** praticien ; implémentation pilotée par `/goal`.
- **« Fonctionnel »** : UI fidèle **+ branchée Supabase** (pas de mock définitif).
- **Thème figé** (pas de tweaks panel runtime) : direction **sérénité**, accent **vert sauge
  `#6E9C84`**, police **éditorial** (Newsreader display + Hanken Grotesk corps), échelle texte
  **confort** (×1.0). Le réglage « Taille du texte » du profil reste fonctionnel (préférence client).
- **Écarts backend** (médicaments, contact d'urgence, RDV) : intégrés comme **vraie migration**
  (Goal 2), pas mockés.

## Référence design (bundle VitalMove)

Écrans patient (5) + overlay :
- **Onboarding** — 4 slides en fondu (Bienvenue / Exercices guidés / Suivez vos progrès / Toujours accompagné).
- **Accueil** — header salutation, hero « Séance du jour » (anneau de progression), stats
  série + douleur, carte médicaments (prochaine prise), carte RDV, bouton « Besoin d'aide ? ».
- **Exercices** — liste (vignette vidéo, zone, séries) + **lecteur guidé plein écran** (vidéo démo,
  étapes numérotées, barre de segments, contrôles play/pause/préc/suiv) + **feedback douleur** en fin
  de séance (échelle 0–8 à 5 visages).
- **Progrès** — hero streak, séances de la semaine (7 pastilles), courbe de douleur (barres animées),
  tuiles stats.
- **Profil** — carte kiné (message / RDV), liste médicaments (pris / à prendre), réglages (rappels,
  taille texte, infos), contact d'urgence.
- **Overlay urgence** — feuille modale : appeler un proche + appeler le SAMU (15).

Design tokens (depuis `theme.jsx`) :
- Neutres **sérénité** : `bg #E8EEE9`, `surface #FBFDFA`, `surfaceAlt #DFE8E0`, `surfaceSunk #D8E2DA`,
  `text #2C3732`, `textMuted #74837A`, `textFaint #A3B0A7`, borders + ombres douces.
- Accent **sauge** : `primary #6E9C84`, `deep #547D66`, `soft #D4E2D9`, `faint #E5EEE7`, `on #FFFFFF`.
- Succès/progrès : `good #86A47E`, `goodSoft #DCE6D6`.
- Polices : display `Newsreader`, corps `Hanken Grotesk`. Échelle confort ×1.0.
- Rayons : cartes 26, pills/IconBtn 999. Cibles tactiles ≥ 44px.
- Animations : `Reveal` (montée + fondu, stagger par délai), `vm-breathe`, respect
  `prefers-reduced-motion`.

---

## 1. Fondation design system (partagé)

**But** : socle visuel commun aux deux espaces.

- **Polices** : `expo-font` + `@expo-google-fonts/hanken-grotesk` + `@expo-google-fonts/newsreader`.
  Chargement dans le root layout avant le rendu (splash hold).
- **`react-native-svg`** pour les icônes et l'anneau de progression.
- **Refonte `lib/constants.ts`** → thème VitalMove figé (sérénité + sauge + éditorial + confort).
  Exposer : palettes neutres, accent, `good`/`goodSoft`, ombres, rayons, familles de polices,
  helper `fs(px)` (scaling lié à la préférence taille texte).
- **Préférence taille texte** : étendre `stores/uiStore.ts` (valeurs `standard` 0.92 / `confort` 1.0 /
  `grand` 1.12) persistée en AsyncStorage ; `fs()` lit cette valeur.
- **Atoms RN** dans `components/ui/`, portés depuis `theme.jsx` :
  `Icon` (set SVG), `Card`, `Button` (variants `primary`/`soft`/`ghost`/`quiet`, tailles sm/md/lg),
  `IconButton`, `Ring` (anneau SVG), `Tag`, `Avatar`, `MediaPlaceholder`, `Reveal`
  (animation montée, no-op si reduce-motion via `AccessibilityInfo`).

**Critères de fin** : un écran de démo rend les atoms aux couleurs/polices VitalMove ;
le changement de taille texte rescale toute l'UI.

## 2. Migration backend (combler les écarts)

**But** : aligner le schéma sur les besoins du design patient.

Nouvelle migration `supabase/migrations/<date>_patient_design_gaps.sql` :
- **`medications`** : `id, patient_id (fk), name, dose, schedule_time, active, created_at`.
- **`medication_intakes`** : `id, medication_id (fk), intake_date, taken_at` — suivi prises du jour.
- **`patients`** : ajout `emergency_contact_name`, `emergency_contact_phone`.
- **`appointments`** : `id, patient_id (fk), practitioner_id (fk), scheduled_at, place, status, notes`.
- **RLS** sur les nouvelles tables : patient lit/écrit les siennes ; praticien lit/écrit celles de
  ses patients (réutiliser `is_my_patient`). Triggers `updated_at` si pertinent.

Puis : régénérer `types/database.types.ts` (`supabase gen types`), compléter `types/app.types.ts`,
créer `services/medications.service.ts` + `services/appointments.service.ts`,
hooks `useMedications` / `useAppointments`, entrées `lib/queryKeys.ts`.

**Critères de fin** : migration appliquée, types régénérés, services/hooks compilent.

## 3. Application PATIENT (UI fidèle + Supabase)

**But** : reproduire les 5 écrans + overlay, branchés sur les données réelles.

Mapping design → backend :
- Accueil séance du jour → `schedule_entries` (date du jour) + `patient_programs` actif +
  `program_exercises` + `progress_tracking`.
- Liste exercices → `program_exercises` du programme actif joints aux `exercises`.
- Vidéo lecteur → `videos` + edge function `generate-video-url` (signed URL TTL 1h) via `useVideoUrl`.
- Feedback douleur → insert `progress_tracking` (`pain_level`, `sets_completed`, `completed_at`,
  `video_watch_percent`).
- Progrès (streak, courbe douleur, séances semaine) → agrégations `progress_tracking` + vue
  `patient_adherence`.
- Médicaments → `medications` / `medication_intakes` (`useMedications`).
- RDV → `appointments` (`useAppointments`).
- Contact d'urgence → champs `patients` ; liens `tel:`.

Sous-étapes :
- **P0 Onboarding** — 4 slides, flag « vu » AsyncStorage, redirection root layout.
- **P1 Accueil** (`app/(patient)/index.tsx`) — header, hero Ring, stats, médicaments, RDV, bouton urgence.
- **P2 Exercices + Player** — liste + lecteur plein écran (vidéo signée, étapes, segments) + feedback
  douleur (écrit `progress_tracking`). Route dédiée (ex. `app/(patient)/exercise/[id].tsx` + écran liste).
- **P3 Progrès** (`app/(patient)/history.tsx`) — streak, semaine, courbe douleur animée, tuiles stats.
- **P4 Profil** — carte kiné (`practitioners`), médicaments, réglages (taille texte fonctionnelle),
  contact d'urgence.
- **Overlay urgence** — feuille modale (proche + SAMU 15), `tel:`.

**Critères de fin** : parcours complet cliquable patient sur données réelles ; une séance validée
écrit en base et se reflète dans Progrès.

## 4. Application PRATICIEN (hors design VitalMove)

**But** : construire l'espace praticien avec le même design system.

- **Dashboard** — patients actifs, adhérence (vue `patient_adherence`), alertes douleur élevée.
- **Patients** — liste, fiche (programmes attribués, progression, douleur), création/invitation
  (edge function `invite-patient`).
- **Exercices** — CRUD + upload vidéo (`VideoUploader` → bucket privé `exercise-videos`).
- **Programmes** — CRUD, ordre des exercices (`ExerciseOrderList`), attribution à un patient +
  génération du planning (`schedule_entries`).
- **Planning** — calendrier hebdo (`WeekCalendar`).

**Critères de fin** : un praticien peut créer un exercice + programme, l'attribuer à un patient, et
le patient le voit dans son app.

## 5. Transverse

- **Notifications** — rappels séance + médicaments (`lib/notifications.ts`, edge function
  `send-exercise-reminder`).
- **Accessibilité senior** — cibles ≥ 44px, contrastes AA, `reduce-motion`, taille texte, libellés.
- **Sécurité** (non négociable, déjà en place) — RLS toutes tables, vidéos signed URL, invitation
  patient uniquement (pas d'inscription publique), `audit_logs` RGPD, jamais de `service_role` côté client.
- **Tests** — services (logique métier), hooks (React Query), rendu des écrans clés.

## 6. Risques & points d'attention

- **Vidéos** : prototype = placeholder ; prévoir un fallback UI si signed URL échoue / vidéo absente.
- **Données de démo** : le design utilise « Marguerite » ; prévoir des seeds Supabase pour développer
  sans saisie manuelle.
- **Streak / agrégations** : décider calcul côté client (simple) vs vue SQL (performant) — démarrer
  client, basculer en vue si besoin.
- **Police Newsreader sur Android** : vérifier le rendu et les poids chargés.

## 7. Séquençage `/goal`

1. **Goal 1 — Fondation design system** : polices + tokens (`constants.ts`) + atoms + préférence taille texte.
2. **Goal 2 — Migration backend** : `medications`, `medication_intakes`, `emergency_contact`,
   `appointments` + RLS + types + services/hooks.
3. **Goal 3 — App patient** : onboarding → accueil → exercices+player → progrès → profil → urgence,
   branchée Supabase.
4. **Goal 4 — App praticien** : dashboard, patients, exercices, programmes, planning.
5. **Goal 5 — Transverse** : notifications, polish accessibilité, tests.

Chaque goal dépend du précédent (1 → 2 → 3 ; 4 dépend de 1 et 2 ; 5 dépend de 3 et 4).
