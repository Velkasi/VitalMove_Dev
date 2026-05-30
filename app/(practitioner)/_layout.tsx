import { Tabs } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import { Theme, Fonts } from '@/lib/constants'

type IoniconName = React.ComponentProps<typeof Ionicons>['name']

function tabIcon(active: IoniconName, inactive: IoniconName) {
  return ({ focused, color, size }: { focused: boolean; color: string; size: number }) => (
    <Ionicons name={focused ? active : inactive} size={size} color={color} />
  )
}

export default function PractitionerLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Theme.primary,
        tabBarInactiveTintColor: Theme.textFaint,
        tabBarStyle: {
          backgroundColor: Theme.surface,
          borderTopColor: Theme.border,
          borderTopWidth: 1,
          height: 84,
          paddingTop: 8,
          paddingBottom: 24,
        },
        tabBarLabelStyle: { fontFamily: Fonts.bodyMedium, fontSize: 11.5, letterSpacing: 0.1 },
        headerStyle: { backgroundColor: Theme.bg, shadowColor: 'transparent', elevation: 0, borderBottomWidth: 0 },
        headerTintColor: Theme.text,
        headerTitleStyle: { fontFamily: Fonts.display, fontSize: 22, color: Theme.text },
        headerShadowVisible: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: 'Patients', tabBarLabel: 'Patients', tabBarIcon: tabIcon('people', 'people-outline') }}
      />
      <Tabs.Screen
        name="programs/index"
        options={{ title: 'Programmes', tabBarLabel: 'Programmes', tabBarIcon: tabIcon('clipboard', 'clipboard-outline') }}
      />
      <Tabs.Screen
        name="exercises/index"
        options={{ title: 'Exercices', tabBarLabel: 'Exercices', tabBarIcon: tabIcon('barbell', 'barbell-outline') }}
      />
      <Tabs.Screen
        name="schedule/index"
        options={{ title: 'Planning', tabBarLabel: 'Planning', tabBarIcon: tabIcon('calendar', 'calendar-outline') }}
      />

      {/* Routes de détail / création : accessibles par navigation, jamais comme onglets. */}
      <Tabs.Screen name="patients/index" options={{ href: null }} />
      <Tabs.Screen name="patients/create" options={{ href: null }} />
      <Tabs.Screen name="patients/[id]/index" options={{ href: null }} />
      <Tabs.Screen name="patients/[id]/programs" options={{ href: null }} />
      <Tabs.Screen name="patients/[id]/progress" options={{ href: null }} />
      <Tabs.Screen name="programs/create" options={{ href: null }} />
      <Tabs.Screen name="programs/[id]" options={{ href: null }} />
      <Tabs.Screen name="exercises/create" options={{ href: null }} />
      <Tabs.Screen name="exercises/[id]" options={{ href: null }} />
    </Tabs>
  )
}
