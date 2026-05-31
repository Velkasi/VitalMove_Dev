import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Slot, useRouter, useSegments } from 'expo-router'
import { useEffect } from 'react'
import { Text, TextInput } from 'react-native'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { useFonts } from 'expo-font'
import {
  Newsreader_400Regular,
  Newsreader_500Medium,
  Newsreader_600SemiBold,
} from '@expo-google-fonts/newsreader'
import {
  HankenGrotesk_400Regular,
  HankenGrotesk_500Medium,
  HankenGrotesk_600SemiBold,
  HankenGrotesk_700Bold,
} from '@expo-google-fonts/hanken-grotesk'
import { Toast } from '@/components/ui/Toast'
import { Fonts } from '@/lib/constants'
import { useAuthStore } from '@/stores/authStore'
import { useUIStore } from '@/stores/uiStore'
import { supabase } from '@/services/supabase'

// Police de corps par défaut sur tous les <Text>/<TextInput> (typo VitalMove).
// Les titres éditoriaux appliquent Fonts.display (Newsreader) explicitement.
const RNText = Text as unknown as { defaultProps?: { style?: unknown; maxFontSizeMultiplier?: number } }
const RNTextInput = TextInput as unknown as { defaultProps?: { style?: unknown; maxFontSizeMultiplier?: number } }
RNText.defaultProps = RNText.defaultProps || {}
RNText.defaultProps.style = [{ fontFamily: Fonts.body }, RNText.defaultProps.style]
// Le texte grandit avec les réglages système (accessibilité senior) mais on plafonne
// le facteur pour éviter de casser les layouts en très grande taille.
RNText.defaultProps.maxFontSizeMultiplier = 1.6
RNTextInput.defaultProps = RNTextInput.defaultProps || {}
RNTextInput.defaultProps.style = [{ fontFamily: Fonts.body }, RNTextInput.defaultProps.style]
RNTextInput.defaultProps.maxFontSizeMultiplier = 1.6

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
    },
  },
})

export default function RootLayout() {
  const { session, role, setSession } = useAuthStore()
  const { hydrated, onboardingSeen, hydrate } = useUIStore()
  const segments = useSegments()
  const router = useRouter()

  const [fontsLoaded] = useFonts({
    Newsreader_400Regular,
    Newsreader_500Medium,
    Newsreader_600SemiBold,
    HankenGrotesk_400Regular,
    HankenGrotesk_500Medium,
    HankenGrotesk_600SemiBold,
    HankenGrotesk_700Bold,
  })

  // Hydrate les préférences persistées (onboarding, taille de texte).
  useEffect(() => {
    hydrate()
  }, [])

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })
    return () => subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!hydrated) return

    const onOnboarding = segments[0] === 'onboarding'

    // Premier lancement : onboarding avant tout.
    if (!onboardingSeen) {
      if (!onOnboarding) router.replace('/onboarding')
      return
    }
    if (onOnboarding) return // l'écran se chargera de rediriger à la fin

    if (!session) {
      router.replace('/(auth)/login')
      return
    }
    if (role === 'practitioner') {
      router.replace('/(practitioner)')
    } else if (role === 'patient') {
      router.replace('/(patient)')
    }
  }, [hydrated, onboardingSeen, session, role])

  // Attendre le chargement des polices éditoriales avant le premier rendu
  // (évite le flash en police système).
  if (!fontsLoaded) return null

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <Slot />
          <Toast />
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  )
}
