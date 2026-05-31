// Helpers Expo Notifications — permissions, enregistrement du token, deep-link au tap.
import { Platform } from 'react-native'
import * as Notifications from 'expo-notifications'
import { savePushToken } from '@/services/patients.service'

/** Affiche les notifications même en foreground. À appeler une fois au démarrage. */
export function configureNotificationHandler(): void {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  })
}

/** Demande la permission et retourne le token Expo Push (ou null si refusé / web). */
export async function registerForPushNotifications(): Promise<string | null> {
  if (Platform.OS === 'web') return null

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'Rappels VitalMove',
      importance: Notifications.AndroidImportance.DEFAULT,
    })
  }

  const { status: existing } = await Notifications.getPermissionsAsync()
  let status = existing
  if (status !== 'granted') {
    status = (await Notifications.requestPermissionsAsync()).status
  }
  if (status !== 'granted') return null

  try {
    const token = await Notifications.getExpoPushTokenAsync()
    return token.data
  } catch {
    return null
  }
}

/**
 * Enregistre le token du patient connecté (permission + stockage Supabase).
 * Best-effort : ne lève jamais (l'app fonctionne sans notifications).
 */
export async function registerPatientPushToken(patientId: string): Promise<string | null> {
  if (!patientId) return null
  try {
    const token = await registerForPushNotifications()
    if (token) await savePushToken(patientId, token)
    return token
  } catch {
    return null
  }
}

/**
 * Écoute le tap sur une notification et déclenche `onOpenToday` quand la
 * notification cible l'écran "Aujourd'hui" (data.screen === 'today').
 * Retourne une fonction de désinscription.
 */
export function addNotificationTapListener(onOpenToday: () => void): () => void {
  const sub = Notifications.addNotificationResponseReceivedListener((response) => {
    const screen = response.notification.request.content.data?.screen
    if (screen === 'today' || screen == null) onOpenToday()
  })
  return () => sub.remove()
}
