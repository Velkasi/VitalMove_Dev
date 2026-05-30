// TODO: Helpers Expo Notifications — enregistrement, permissions, scheduling
import * as Notifications from 'expo-notifications'

/** Demande la permission de notifications et retourne le token Expo Push */
export async function registerForPushNotifications(): Promise<string | null> {
  const { status } = await Notifications.requestPermissionsAsync()
  if (status !== 'granted') return null

  const token = await Notifications.getExpoPushTokenAsync()
  return token.data
}

/** Configure le handler de notifications en foreground */
export function configureNotificationHandler(): void {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  })
}
