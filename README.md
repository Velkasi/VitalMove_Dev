# VitalMove

Application mobile de **suivi de kinésithérapie pour seniors**, avec deux espaces :

- **Patient** — séance du jour, exercices guidés (vidéos), suivi douleur/progression, médicaments, rendez-vous, bouton d'urgence.
- **Praticien** — dashboard (adhérence, alertes douleur), patients, exercices (+ vidéos), programmes, planning, invitation patient.

Design canonique **VitalMove** : fond *chaleur* (crème), accent *sauge* (vert), typographie éditoriale (Newsreader + Hanken Grotesk).

---

## Stack

| Domaine | Techno |
|---|---|
| Frontend | Expo (React Native) + **Expo Router** (navigation par fichiers) |
| État | **TanStack Query v5** (server state) + **Zustand** (client state) |
| Backend | **Supabase** — Postgres + RLS + Storage + Edge Functions (Deno) |
| Langage | TypeScript strict |
| Tests | Jest (`jest-expo`) + Testing Library |

---

## Prérequis

- **Node.js 18+** et npm
- **Expo CLI** (via `npx`, rien à installer globalement)
- **EAS CLI** pour les builds : `npm i -g eas-cli` (ou `npx eas-cli`)
- Un compte **Expo** (https://expo.dev) et un compte **Supabase**
- App **Expo Go** sur le téléphone (dev) — ou un build de développement pour les modules natifs (notifications, vidéo)

---

## Installation

```bash
git clone https://github.com/Velkasi/VitalMove_Dev.git
cd VitalMove_Dev
npm install
```

Crée le fichier **`.env.local`** (jamais commité) à la racine :

```bash
EXPO_PUBLIC_SUPABASE_URL=https://<project_ref>.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=<clé anon publique>
```

> ⚠️ La `service_role` key ne va **jamais** côté client ni dans `.env.local` — uniquement dans les secrets des Edge Functions.

---

## Développement & correction de bugs

```bash
npx expo start            # serveur de dev (QR code Expo Go / navigateur)
npx expo start -c         # idem en vidant le cache Metro (après changement de police, env, config)
npx expo start --tunnel   # tunnel (device réel hors du réseau local)
npx expo start --web      # version web (react-native-web)
```

**Boucle de correction de bug :**

1. Lance `npx expo start` et ouvre l'app (Expo Go, build dev, ou web).
2. Modifie le code → **sauvegarde** : le **Fast Refresh** recharge l'écran instantanément (l'état est préservé autant que possible).
3. Si l'écran ne reflète pas le changement (cache, polices, variables `EXPO_PUBLIC_*`, `app.config.ts`) → relance avec **`-c`** et rafraîchis (sur web : `Ctrl+Shift+R`).
4. Avant de committer, vérifie :

```bash
npm run typecheck   # tsc --noEmit (doit être à 0 erreur)
npm test            # suite Jest (doit être verte)
```

> Les variables `EXPO_PUBLIC_*` sont lues **au bundling** : tout changement de `.env.local` nécessite un redémarrage du serveur.

> Spécificité web : `Alert.alert` (avec boutons) n'est pas géré par react-native-web — les confirmations utilisent un fallback `window.confirm`.

### Backend Supabase

```bash
supabase link --project-ref <project_ref>                 # lier le projet
supabase db push                                          # appliquer les migrations (supabase/migrations)
supabase functions deploy <nom>                           # déployer une Edge Function
supabase gen types typescript --linked > types/database.types.ts   # régénérer les types
```

Edge Functions :
- `invite-patient` — invitation patient par magic link (réservé aux praticiens)
- `generate-video-url` — signed URL vidéo (TTL 1 h, contrôle d'accès)
- `send-exercise-reminder` — rappels push (`?type=morning` séance + médicaments, `?type=evening` rattrapage), déclenché par CRON

---

## Déploiement sur Expo (EAS)

### 1. Configuration initiale (une fois)

```bash
eas login
eas init                  # crée/associe le projet EAS, remplit extra.eas.projectId
eas build:configure       # génère eas.json (profils de build)
```

Renseigne le vrai `projectId` EAS dans `app.config.ts` (`extra.eas.projectId`) — `eas init` le fait automatiquement.

Configure les variables d'environnement de build (URL + anon key) :

```bash
eas env:create --name EXPO_PUBLIC_SUPABASE_URL --value https://<ref>.supabase.co
eas env:create --name EXPO_PUBLIC_SUPABASE_ANON_KEY --value <clé anon>
```

### 2. Builds natifs

```bash
eas build --platform android --profile preview        # APK de test
eas build --platform ios --profile preview            # build interne iOS
eas build --platform all --profile production         # builds stores
```

### 3. Soumission aux stores

```bash
eas submit --platform android --latest
eas submit --platform ios --latest
```

### 4. Mises à jour OTA (correction de bug sans rebuild) — **EAS Update**

Pour pousser un correctif JS/asset à un build déjà installé, **sans repasser par les stores** :

```bash
# Installation du module (une fois)
npx expo install expo-updates

# Publier un correctif sur un canal
eas update --branch production --message "fix: corrige la déconnexion"
eas update --branch preview    --message "fix: ajuste l'accueil patient"
```

- Les **changements de code natif** (ajout d'une lib native, `app.config.ts`, permissions) nécessitent un **nouveau build** — l'OTA ne suffit pas.
- Les **changements purement JS/TS/assets** (logique, écrans, styles, textes) se diffusent en **OTA**.
- Aligner `runtimeVersion` (dans `app.config.ts`) entre le build et l'update : un update n'est délivré qu'aux builds de même `runtimeVersion`.

### Web (optionnel)

```bash
npx expo export --platform web   # build statique dans dist/
```

---

## Comptes de démo

| Rôle | Email | Mot de passe |
|---|---|---|
| Praticien | `demo@vitalmove.app` | `VitalMove2026!` |
| Patient | `marguerite@vitalmove.app` | `VitalMove2026!` |

> Selon la config Supabase Auth, la **confirmation email** peut être requise à l'inscription. En dev, la désactiver (Dashboard → Authentication → Providers → Email) pour un login immédiat.

---

## Structure du projet

```
app/                 # Écrans (Expo Router) : (auth) / (patient) / (practitioner)
components/          # UI : ui/ (atoms), patient/vm.tsx (design system), exercise/ program/ schedule/ video/ layout/
hooks/               # Hooks TanStack Query (use<Entity>)
services/            # Couche Supabase (async, throw sur erreur)
stores/              # Zustand (authStore, uiStore)
lib/                 # constants (tokens), queryKeys, dateUtils, formatters, notifications, sessionStats
types/               # app.types.ts (métier), database.types.ts (généré)
supabase/            # migrations SQL + Edge Functions Deno
design/vitalmove/    # handoff design canonique
__tests__/           # tests Jest
```

---

## Sécurité (règles non négociables)

- **RLS** activée sur toutes les tables ; un praticien ne voit que ses propres patients/exercices/programmes.
- **Signed URLs** pour les vidéos (TTL 1 h, via Edge Function).
- Pas d'inscription publique patient — **invitation uniquement** par le praticien.
- Journalisation RGPD dans `audit_logs` (via fonction `log_audit`, SECURITY DEFINER).
- La `service_role` key reste exclusivement côté serveur (Edge Functions).

---

## Scripts npm

```bash
npm start            # expo start
npm run web          # expo start --web
npm run typecheck    # tsc --noEmit
npm test             # jest
npm run lint         # expo lint
```
