# Goals VitalMove — pilotage `/goal`

Séquence d'implémentation dérivée du spec
[`docs/superpowers/specs/2026-05-30-vitalmove-implementation-design.md`](../superpowers/specs/2026-05-30-vitalmove-implementation-design.md).

Chaque fichier `goal-N-*.md` contient un **prompt paste-ready** pour `/goal` + ses critères
d'acceptation. Lance-les dans l'ordre (dépendances ci-dessous).

| Goal | Fichier | Dépend de |
|------|---------|-----------|
| 1 — Fondation design system | [goal-1-design-system.md](goal-1-design-system.md) | — |
| 2 — Migration backend | [goal-2-backend-migration.md](goal-2-backend-migration.md) | 1 |
| 3 — App patient | [goal-3-patient-app.md](goal-3-patient-app.md) | 1, 2 |
| 4 — App praticien | [goal-4-practitioner-app.md](goal-4-practitioner-app.md) | 1, 2 |
| 5 — Transverse | [goal-5-cross-cutting.md](goal-5-cross-cutting.md) | 3, 4 |

**Référence design** : `design/vitalmove/` (prototype + transcript).
Le thème est figé : sérénité + accent sauge `#6E9C84` + police éditorial (Newsreader) + taille confort.
