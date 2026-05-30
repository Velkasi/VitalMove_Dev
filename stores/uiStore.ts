// Store client (Zustand) — préférences UI persistées.
// Pour l'instant : préférence de taille de texte (accessibilité senior).
import AsyncStorage from '@react-native-async-storage/async-storage'
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import {
  DEFAULT_TEXT_SIZE,
  TextScale,
  _setCurrentTextSize,
  type TextSizePref,
} from '@/lib/constants'

interface UIState {
  textSize: TextSizePref
  setTextSize: (pref: TextSizePref) => void
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      textSize: DEFAULT_TEXT_SIZE,
      setTextSize: (pref) => {
        _setCurrentTextSize(pref)
        set({ textSize: pref })
      },
    }),
    {
      name: 'vitalmove-ui',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ textSize: state.textSize }),
      onRehydrateStorage: () => (state) => {
        // Synchronise le miroir module de `fs()` après réhydratation.
        _setCurrentTextSize(state?.textSize ?? DEFAULT_TEXT_SIZE)
      },
    },
  ),
)

// Hook réactif : recompose les composants quand la préférence change.
// `fs()` module reste utilisable hors composant (styles statiques).
export function useFs(): (px: number) => number {
  const textSize = useUIStore((s) => s.textSize)
  return (px: number) => Math.round(px * TextScale[textSize] * 10) / 10
}
