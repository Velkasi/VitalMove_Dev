// Drapeau "onboarding vu" — persistant via AsyncStorage.
import AsyncStorage from '@react-native-async-storage/async-storage'

const KEY = 'vm.onboardingSeen'

export async function hasSeenOnboarding(): Promise<boolean> {
  try {
    return (await AsyncStorage.getItem(KEY)) === '1'
  } catch {
    return false
  }
}

export async function markOnboardingSeen(): Promise<void> {
  try {
    await AsyncStorage.setItem(KEY, '1')
  } catch {
    // stockage indisponible — sans persistance, l'onboarding réapparaîtra (acceptable)
  }
}
