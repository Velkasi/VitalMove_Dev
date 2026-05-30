import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Slot } from 'expo-router'
import { SafeAreaProvider } from 'react-native-safe-area-context'

// Base minimale — le chargement des polices (Goal 1) et la redirection auth
// (goal auth) seront ajoutés ici lors de la reconstruction via /goal.
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 1,
    },
  },
})

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <SafeAreaProvider>
        <Slot />
      </SafeAreaProvider>
    </QueryClientProvider>
  )
}
