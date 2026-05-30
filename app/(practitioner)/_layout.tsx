import { Tabs } from 'expo-router'
import { Colors } from '@/lib/constants'

export default function PractitionerLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors.primary[500],
        tabBarInactiveTintColor: Colors.text.disabled,
        tabBarStyle: { backgroundColor: Colors.bg.card },
        headerStyle: { backgroundColor: Colors.bg.card },
        headerTintColor: Colors.text.primary,
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Patients', tabBarLabel: 'Patients' }} />
      <Tabs.Screen name="programs/index" options={{ title: 'Programmes', tabBarLabel: 'Programmes' }} />
      <Tabs.Screen name="exercises/index" options={{ title: 'Exercices', tabBarLabel: 'Exercices' }} />
      <Tabs.Screen name="schedule/index" options={{ title: 'Planning', tabBarLabel: 'Planning' }} />
    </Tabs>
  )
}
