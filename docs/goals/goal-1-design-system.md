# Goal 1 — Fondation design system

## Prompt `/goal` (à copier)

```
Implémente le Goal 1 (Fondation design system) du spec
docs/superpowers/specs/2026-05-30-vitalmove-implementation-design.md.

Référence design : design/vitalmove/project/app/theme.jsx (tokens + atoms) et
design/vitalmove/project/VitalMove.html (shell). Thème FIGÉ : direction "sérénité",
accent "sauge" #6E9C84, police éditorial (Newsreader display + Hanken Grotesk corps),
échelle texte "confort" (×1.0).

À livrer :
1. Polices : installer expo-font + @expo-google-fonts/hanken-grotesk +
   @expo-google-fonts/newsreader. Charger dans app/_layout.tsx avant rendu (splash hold).
2. react-native-svg pour icônes + anneau.
3. lib/constants.ts porte DÉJÀ les tokens VitalMove (Theme, Colors compat, Fonts, TextScale) —
   s'appuyer dessus, ne pas réintroduire l'ancienne palette. Ajouter le helper fs(px) qui lit
   la préférence taille texte (voir point 4).
4. Préférence taille texte dans stores/uiStore.ts (TextScale : standard 0.92 / confort 1.0 /
   grand 1.12, défaut DEFAULT_TEXT_SIZE = confort) persistée AsyncStorage ; fs() lit cette valeur.
5. Atoms RN dans components/ui/ portés depuis theme.jsx : Icon (set SVG), Card,
   Button (variants primary/soft/ghost/quiet, tailles sm/md/lg), IconButton, Ring (SVG),
   Tag, Avatar, MediaPlaceholder, Reveal (animation montée, no-op si reduce-motion via
   AccessibilityInfo).
6. Base propre : pas de composants UI legacy à préserver. Garder intacts les exports compat
   `Colors`/`Spacing`/`BorderRadius`/`FontSize` de `lib/constants.ts` (consommés par les atoms
   reconstruits). L'écran provisoire `app/index.tsx` peut servir de base au demo.

Conventions du projet : TypeScript strict, atoms dans components/ui/, tokens dans
lib/constants.ts. Ne touche pas au backend.
```

## Critères d'acceptation

- `npx expo start` démarre sans erreur, polices chargées.
- Un écran de démo affiche Card/Button/Ring/Tag/Avatar aux couleurs et polices VitalMove.
- Changer la préférence taille texte rescale toute l'UI (via `fs()`).
- `reduce-motion` désactive les animations `Reveal`.
- Les exports compat (`Colors`/`Spacing`/`BorderRadius`/`FontSize`) restent disponibles dans `lib/constants.ts`.

## Notes

- Les atoms du prototype sont en JSX web (`div`/`style`) ; les porter en RN
  (`View`/`Text`/`StyleSheet` ou style inline) en gardant le rendu visuel.
- `Ring` (anneau de progression) = `react-native-svg` `Circle` avec `strokeDasharray`/`offset`.
