import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Slot, useRouter, useSegments } from 'expo-router'
import { useEffect } from 'react'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { Toast } from '@/components/ui/Toast'
import { useAuthStore } from '@/stores/authStore'
import { useUIStore } from '@/stores/uiStore'
import { supabase } from '@/services/supabase'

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
