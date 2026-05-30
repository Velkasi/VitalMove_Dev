// Design tokens — VitalMove (design canonique du projet).
// Thème figé : direction "sérénité", accent "sauge", police éditoriale, taille "confort".
// Référence : design/vitalmove/project/app/theme.jsx
//
// `Colors`/`Spacing`/`BorderRadius`/`FontSize` conservent la forme historique (compat des
// écrans existants) mais portent les valeurs VitalMove. `Theme` expose le jeu complet de
// tokens utilisé par les atoms (components/ui/) construits au Goal 1.

// ─────────────────────────────────────────── Thème complet VitalMove (sérénité + sauge)
export const Theme = {
  // neutres — direction "sérénité"
  bg: '#E8EEE9',
  bgTop: '#EEF3EE',
  surface: '#FBFDFA',
  surfaceAlt: '#DFE8E0',
  surfaceSunk: '#D8E2DA',
  text: '#2C3732',
  textMuted: '#74837A',
  textFaint: '#A3B0A7',
  border: 'rgba(44,55,50,0.08)',
  borderStrong: 'rgba(44,55,50,0.14)',
  shadow: '0 18px 40px -20px rgba(56,86,68,0.28)',
  shadowSoft: '0 8px 24px -14px rgba(56,86,68,0.20)',
  scrim: 'rgba(34,48,40,0.42)',

  // accent — "sauge"
  primary: '#6E9C84',
  deep: '#547D66',
  soft: '#D4E2D9',
  faint: '#E5EEE7',
  on: '#FFFFFF',

  // succès / progrès
  good: '#86A47E',
  goodSoft: '#DCE6D6',

  // urgence
  danger: '#B0503F',
  dangerSoft: '#E9C9C2',
} as const

// Familles de polices (chargées via @expo-google-fonts au Goal 1).
export const Fonts = {
  display: 'Newsreader_600SemiBold', // éditorial
  body: 'HankenGrotesk_400Regular',
  bodyMedium: 'HankenGrotesk_500Medium',
  bodySemibold: 'HankenGrotesk_600SemiBold',
  bodyBold: 'HankenGrotesk_700Bold',
} as const

// Échelle de taille de texte (préférence accessibilité — pilotée par uiStore au Goal 1).
// Défaut figé du projet : "confort".
export const TextScale = {
  standard: 0.92,
  confort: 1.0,
  grand: 1.12,
} as const

export type TextSizePref = keyof typeof TextScale
export const DEFAULT_TEXT_SIZE: TextSizePref = 'confort'

// Préférence de taille texte courante, miroir module du store (uiStore).
// Permet à `fs()` de scaler sans importer le store (évite la dépendance circulaire :
// uiStore importe ce module pour TextScale/DEFAULT_TEXT_SIZE à l'init).
let currentTextSize: TextSizePref = DEFAULT_TEXT_SIZE

// Appelé par uiStore au set / à la réhydratation AsyncStorage.
export function _setCurrentTextSize(pref: TextSizePref): void {
  currentTextSize = pref
}

// Scale une taille en px selon la préférence courante. Source : theme.jsx (`fs`).
export function fs(px: number): number {
  return Math.round(px * TextScale[currentTextSize] * 10) / 10
}

// ─────────────────────────────────────────── Compat historique (valeurs VitalMove)
export const Colors = {
  primary: {
    900: Theme.deep,     // #547D66 — texte accentué sur fond clair
    500: Theme.primary,  // #6E9C84 — CTAs, éléments actifs
    400: Theme.good,     // #86A47E — état actif clair
    100: Theme.faint,    // #E5EEE7 — fonds de cartes, badges
  },
  accent: {
    500: '#6E93B9',      // ciel — info / navigation secondaire (harmonisé VitalMove)
    100: '#E8EEF4',
  },
  bg: {
    main: Theme.bg,        // #E8EEE9
    card: Theme.surface,   // #FBFDFA
    input: Theme.surfaceAlt, // #DFE8E0
  },
  text: {
    primary: Theme.text,        // #2C3732
    secondary: Theme.textMuted, // #74837A
    disabled: Theme.textFaint,  // #A3B0A7
  },
  status: {
    success: Theme.good,   // #86A47E
    warning: '#C9A35C',    // ocre doux
    error: Theme.danger,   // #B0503F
    rest: '#6E93B9',       // ciel — jours de repos
  },
} as const

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
} as const

export const BorderRadius = {
  sm: 14,
  md: 18,
  lg: 26,    // rayon des cartes VitalMove
  full: 9999, // pills / icon buttons
} as const

export const FontSize = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 22,
  '2xl': 24,
  '3xl': 28,
} as const
