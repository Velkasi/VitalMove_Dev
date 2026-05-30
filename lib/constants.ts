// Design tokens — VitalMove (design canonique du projet).
// Thème figé (handoff Claude Design) : direction "chaleur", accent "sauge",
// police éditoriale (Newsreader + Hanken Grotesk), taille "confort".
// Source de vérité : design/vitalmove/project/app/theme.jsx (TWEAK_DEFAULTS du HTML).
//
// `Colors`/`Spacing`/`BorderRadius`/`FontSize` conservent la forme historique (compat des
// écrans existants) mais portent les valeurs VitalMove. `Theme` expose le jeu complet de
// tokens utilisé par les atoms (components/patient/vm.tsx, components/ui/).

// ─────────────────────────────────────────── Thème complet VitalMove (chaleur + sauge)
export const Theme = {
  // neutres — direction "chaleur" (fond crème chaleureux)
  bg: '#F3ECE2',
  bgTop: '#F8F2EA',
  surface: '#FEFBF6',
  surfaceAlt: '#F4EADD',
  surfaceSunk: '#EFE4D6',
  text: '#3A332C',
  textMuted: '#8B8073',
  textFaint: '#B7AC9D',
  border: 'rgba(58,51,44,0.08)',
  borderStrong: 'rgba(58,51,44,0.14)',
  shadow: '0 18px 40px -20px rgba(120,86,54,0.30)',
  shadowSoft: '0 8px 24px -14px rgba(120,86,54,0.22)',
  shadowColor: '#785636', // teinte d'ombre chaude (RN shadowColor)
  scrim: 'rgba(58,46,36,0.42)',

  // accent — "sauge" (vert doux)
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
