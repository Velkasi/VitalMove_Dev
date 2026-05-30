import { create } from 'zustand'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { DEFAULT_TEXT_SIZE, type TextSizePref } from '@/lib/constants'

const TEXT_SIZE_KEY = 'vm.textSize'
const ONBOARDING_KEY = 'vm.onboardingSeen'

interface UIStore {
  isLoading: boolean
  activePatientId: string | null
  /** Préférence accessibilité — pilote l'échelle de texte de tous les écrans patient. */
  textSize: TextSizePref
  /** Onboarding déjà vu (réactif pour piloter la redirection racine). */
  onboardingSeen: boolean
  /** Hydratation du stockage persistant terminée. */
  hydrated: boolean
  setLoading: (loading: boolean) => void
  setActivePatient: (id: string | null) => void
  setTextSize: (size: TextSizePref) => void
  setOnboardingSeen: (seen: boolean) => void
  /** Hydrate les préférences persistées (appelé au démarrage). */
  hydrate: () => Promise<void>
}

export const useUIStore = create<UIStore>((set) => ({
  isLoading: false,
  activePatientId: null,
  textSize: DEFAULT_TEXT_SIZE,
  onboardingSeen: false,
  hydrated: false,

  setLoading: (isLoading) => set({ isLoading }),
  setActivePatient: (activePatientId) => set({ activePatientId }),

  setTextSize: (textSize) => {
    set({ textSize })
    AsyncStorage.setItem(TEXT_SIZE_KEY, textSize).catch(() => {})
  },

  setOnboardingSeen: (onboardingSeen) => {
    set({ onboardingSeen })
    AsyncStorage.setItem(ONBOARDING_KEY, onboardingSeen ? '1' : '0').catch(() => {})
  },

  hydrate: async () => {
    try {
      const [storedSize, storedOnb] = await Promise.all([
        AsyncStorage.getItem(TEXT_SIZE_KEY),
        AsyncStorage.getItem(ONBOARDING_KEY),
      ])
      set({
        textSize:
          storedSize === 'standard' || storedSize === 'confort' || storedSize === 'grand'
            ? storedSize
            : DEFAULT_TEXT_SIZE,
        onboardingSeen: storedOnb === '1',
        hydrated: true,
      })
    } catch {
      set({ hydrated: true })
    }
  },
}))
