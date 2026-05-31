import { useEffect } from 'react'
import { Tabs, useRouter } from 'expo-router'
import { Icon, T } from '@/components/patient/vm'
import { usePatientId } from '@/hooks/usePatientId'
import {
  configureNotificationHandler,
  registerPatientPushToken,
  addNotificationTapListener,
} from '@/lib/notifications'

export default function PatientLayout() {
  const router = useRouter()
  const patientId = usePatientId()

  useEffect(() => {
    configureNotificationHandler()
  }, [])

  // Enregistre le token push du patient connecté.
  useEffect(() => {
    if (patientId) void registerPatientPushToken(patientId)
  }, [patientId])

  // Tap sur une notification de rappel → écran "Aujourd'hui".
  useEffect(() => {
    return addNotificationTapListener(() => router.replace('/(patient)'))
  }, [router])

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: T.primary,
        tabBarInactiveTintColor: T.textFaint,
        tabBarStyle: {
          backgroundColor: T.surface,
          borderTopColor: T.border,
          height: 64,
          paddingBottom: 10,
          paddingTop: 8,
        },
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Accueil',
          tabBarIcon: ({ color }) => <Icon name="home" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="exercises"
        options={{
          title: 'Exercices',
          tabBarIcon: ({ color }) => <Icon name="dumbbell" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          title: 'Progrès',
          tabBarIcon: ({ color }) => <Icon name="trend" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profil',
          tabBarIcon: ({ color }) => <Icon name="user" size={24} color={color} />,
        }}
      />
      {/* Routes hors barre d'onglets */}
      <Tabs.Screen name="schedule" options={{ href: null }} />
      <Tabs.Screen name="exercise/[id]" options={{ href: null, tabBarStyle: { display: 'none' } }} />
    </Tabs>
  )
}
