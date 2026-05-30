# Goal 3 — Application patient (UI fidèle + Supabase)

## Prompt `/goal` (à copier)

```
Implémente le Goal 3 (App patient) du spec
docs/superpowers/specs/2026-05-30-vitalmove-implementation-design.md.

Reproduis fidèlement les 5 écrans patient du design (référence : design/vitalmove/project/app/
home.jsx, exercises.jsx, progress-profile.jsx, onboarding.jsx + shell VitalMove.html) en React
Native, et branche-les sur le backend Supabase via les services/hooks existants (Goal 2 inclus).
Utilise les atoms du design system (Goal 1).

À livrer :
- P0 Onboarding : 4 slides en fondu (textes du prototype), flag "vu" en AsyncStorage,
  redirection depuis app/_layout.tsx.
- P1 Accueil app/(patient)/index.tsx : header salutation, hero "Séance du jour" (Ring de
  progression depuis progress_tracking du jour), stats série + douleur, carte médicaments
  (useMedications), carte RDV (useAppointments), bouton "Besoin d'aide ?" -> overlay urgence.
- P2 Exercices + lecteur : liste des program_exercises du programme actif joints aux exercises ;
  lecteur guidé plein écran (vidéo signée via generate-video-url/useVideoUrl, étapes numérotées,
  barre de segments, contrôles play/pause/préc/suiv) ; feedback douleur en fin de séance (échelle
  0-8, 5 visages) qui écrit progress_tracking (pain_level, sets_completed, completed_at,
  video_watch_percent).
- P3 Progrès app/(patient)/history.tsx : hero streak (calculé), séances de la semaine (7 pastilles),
  courbe de douleur (barres animées), tuiles stats — agrégations progress_tracking + vue
  patient_adherence.
- P4 Profil : carte kiné (practitioners) avec actions Message/RDV, liste médicaments,
  réglages (taille texte FONCTIONNELLE via uiStore), contact d'urgence (champs patients).
- Overlay urgence : feuille modale (proche + SAMU 15), liens tel:.

Mapping données dans le spec §3. Respecte l'accessibilité senior (cibles >= 44px, contrastes,
reduce-motion). Loading = Skeleton, vide = EmptyState, erreurs = Toast. Ne casse pas la nav
existante (auth + role redirect).
```

## Critères d'acceptation

- Parcours complet cliquable : onboarding → accueil → démarrer séance → lecteur → feedback douleur
  → retour accueil avec progression mise à jour.
- Une séance validée **écrit en base** (`progress_tracking`) et se reflète dans l'écran Progrès.
- Vidéo lue via **signed URL** (TTL 1h) ; fallback UI si vidéo absente.
- Médicaments, RDV, contact d'urgence affichent les **données réelles** du patient connecté.
- Le réglage taille texte change réellement le rendu de tous les écrans patient.

## Notes

- Le design utilise « Marguerite » : développer avec les seeds du Goal 2.
- Streak : démarrer en calcul client ; basculer en vue SQL si perf insuffisante (spec §6).
