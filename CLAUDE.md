# VitalMove — Instructions Claude Code

## État du projet — base propre (2026-05-30)

> Projet relocalisé dans `C:\00_VScode\08_VitalMove` (l'ancien dossier `Kine_SaaS_POC` est
> conservé en archive, non utilisé). **Base propre** : seuls la fondation (design, spec, 5 goals,
> tokens, backend Supabase, types, helpers `lib/`, config Expo) et un `app/` minimal bootable
> sont en place. Le **code applicatif** (écrans, services, hooks, composants UI, stores) est
> **reconstruit via les 5 `/goal`** — voir `docs/goals/`.

## Design canonique — VitalMove (SOURCE UNIQUE)

> Le design de référence du projet est **VitalMove** (handoff Claude Design).
> C'est la SEULE source de vérité visuelle. Tout design antérieur est **abandonné**.

- **Référence** : `design/vitalmove/` (prototype) + spec `docs/superpowers/specs/2026-05-30-vitalmove-implementation-design.md`.
- **Thème figé** : direction **sérénité**, accent **sauge `#6E9C84`** (deep `#547D66`, soft `#D4E2D9`, faint `#E5EEE7`),
  neutres (bg `#E8EEE9`, surface `#FBFDFA`, surfaceAlt `#DFE8E0`, surfaceSunk `#D8E2DA`, text `#2C3732`,
  textMuted `#74837A`, textFaint `#A3B0A7`), good `#86A47E`/`#DCE6D6`.
- **Polices** : display **Newsreader** (éditorial) + corps **Hanken Grotesk**. Échelle texte **confort** (×1.0).
- **Formes** : rayon carte **26**, pills **999**, ombres douces, animations `Reveal` (respect reduce-motion).
- **Tokens** : `lib/constants.ts` porte déjà les tokens VitalMove — `Theme` (jeu complet),
  `Colors`/`Spacing`/`BorderRadius`/`FontSize` (compat), `Fonts`, `TextScale` (défaut `confort`).
- **ABANDONNÉ — ne pas utiliser** : l'ancienne palette (vert `#2D9B6F`, system fonts, rayon 12).

## Stack
- Frontend: Expo (React Native) avec Expo Router (file-based navigation)
- Backend: Supabase (Auth + DB PostgreSQL + Storage + Edge Functions Deno)
- Etat: React Query v5 (server state) + Zustand v4 (client state)
- Langage: TypeScript strict

## Structure cible (reconstruite via /goal)
```
app/               # Expo Router — routes file-based
  _layout.tsx      # Root layout (minimal pour l'instant ; fonts + auth via /goal)
  index.tsx        # Écran provisoire (remplacé par /goal)
  (auth)/          # Stack login/register                      [à reconstruire]
  (practitioner)/  # Tabs praticien                            [à reconstruire]
  (patient)/       # Tabs patient                              [à reconstruire]
components/        # Composants React Native                   [à reconstruire]
  ui/              # Atoms VitalMove : Icon, Card, Button, IconButton, Ring, Tag, Avatar...
  exercise/ video/ program/ patient/ progress/
services/          # Couche Supabase                           [à reconstruire]
hooks/             # React Query hooks                         [à reconstruire]
stores/            # Zustand : authStore, uiStore              [à reconstruire]
lib/               # ✅ constants.ts (tokens), queryKeys, dateUtils, formatters, notifications
types/             # ✅ app.types.ts, database.types.ts, navigation.types.ts
supabase/          # ✅ config, migrations SQL, Edge Functions Deno (fondation backend)
design/vitalmove/  # ✅ prototype design canonique
docs/              # ✅ spec + prompts /goal
```

## Commandes utiles
```bash
npx expo start                    # Serveur de dev
npx expo start --tunnel           # Tunnel ngrok pour device réel
supabase start                    # Supabase local (Docker)
supabase db push                  # Appliquer les migrations
supabase gen types typescript --linked > types/database.types.ts  # Régénérer les types
supabase functions deploy generate-video-url  # Déployer une Edge Function
npx expo run:android              # Build natif Android
npx expo run:ios                  # Build natif iOS
```

## Variables d'environnement
Fichier: `.env.local` (jamais committé)
- `EXPO_PUBLIC_SUPABASE_URL` — URL projet Supabase
- `EXPO_PUBLIC_SUPABASE_ANON_KEY` — Clé publique anon (safe côté client)

Variables Edge Functions (Supabase Vault / Secrets) :
- `SUPABASE_SERVICE_ROLE_KEY` — Clé admin (JAMAIS dans le code frontend)
- `SUPABASE_ANON_KEY` — Clé anon pour les Edge Functions
- `APP_URL` — URL deep link (ex: vitalmove://)

## Conventions
- Hooks React Query dans `hooks/` — nommés `use<Entity>`
- Services Supabase dans `services/` — fonctions async, throw sur erreur
- Types dans `types/` — `app.types.ts` métier, `database.types.ts` auto-généré
- Stores Zustand dans `stores/` — un store par domaine
- Atoms réutilisables dans `components/ui/`
- Tokens dans `lib/constants.ts` — toujours utiliser Theme/Colors/Spacing/BorderRadius
- Clés React Query centralisées dans `lib/queryKeys.ts`

## Sécurité (règles non négociables)
- La `service_role` key ne va JAMAIS dans le code frontend ni dans `.env.local`
- RLS activé sur toutes les tables (voir migration)
- Signed URLs pour toutes les vidéos (TTL 1h via Edge Function `generate-video-url`)
- Logs d'accès dans `audit_logs` pour la conformité RGPD
- Pas d'inscription publique pour les patients — invitation uniquement par le praticien

## MCP disponibles
- **supabase** : migrations, edge functions, storage, RLS, types (nécessite SUPABASE_ACCESS_TOKEN)
- **github** : push, PR, issues (nécessite GITHUB_TOKEN)
- **filesystem** : lecture/écriture dans C:/00_VScode/08_VitalMove
- **context7** : documentation Expo, Supabase, React Native, TanStack Query

## Documentation projet
- **Design VitalMove (canonique)** : `design/vitalmove/` (repo) + spec `docs/superpowers/specs/2026-05-30-vitalmove-implementation-design.md`
- **Prompts /goal** : `docs/goals/` (repo)
- Workflow VitalMove : `C:\01_Claude_Vault\Claude_Code\Projects\VitalMove\vitalmove-workflow.md`
- Shared memory : `C:\01_Claude_Vault\Claude_Code\Projects\VitalMove\shared-memory.md`
