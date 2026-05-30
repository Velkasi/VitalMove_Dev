# Goal 5 — Transverse (notifications, accessibilité, tests)

## Prompt `/goal` (à copier)

```
Implémente le Goal 5 (Transverse) du spec
docs/superpowers/specs/2026-05-30-vitalmove-implementation-design.md.

À livrer :
- Notifications : lib/notifications.ts (enregistrement token Expo + permissions patient).
  Rappels séance + médicaments via edge function send-exercise-reminder (CRON). Tap -> écran
  "Aujourd'hui". Stocker le token côté patient.
- Accessibilité senior : audit cibles tactiles >= 44px, contrastes AA, reduce-motion respecté,
  test font scaling (très grande taille sans casser les layouts), libellés d'accessibilité.
- Sécurité (vérification finale) : RLS testée avec deux comptes praticiens isolés ; signed URLs
  vidéo non réutilisables et expirées correctement ; aucune service_role côté client ;
  audit_logs alimentés.
- Tests : services (logique métier), hooks (React Query), rendu des écrans clés patient.

Ne régresse pas les Goals 1-4.
```

## Critères d'acceptation

- Notification reçue sur un device test à l'heure du rappel ; le tap ouvre l'écran "Aujourd'hui".
- Aucun layout cassé en taille texte maximale ; reduce-motion neutralise les animations.
- Review RLS : un praticien A ne voit jamais les données d'un praticien B.
- Suite de tests verte (services + hooks + écrans clés).

## Notes

- `send-exercise-reminder` et `weekly-report` sont des edge functions déjà esquissées.
- Penser au rappel de rattrapage (séance non faite) en fin de journée.
