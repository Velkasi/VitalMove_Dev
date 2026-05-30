// Types de navigation Expo Router
// Expo Router utilise le file-system, ces types sont des helpers pour useLocalSearchParams

export type AuthRouteParams = {
  '/(auth)/login': undefined
  '/(auth)/register': undefined
}

export type PractitionerRouteParams = {
  '/(practitioner)': undefined
  '/(practitioner)/patients/create': undefined
  '/(practitioner)/patients/[id]': { id: string }
  '/(practitioner)/patients/[id]/programs': { id: string }
  '/(practitioner)/patients/[id]/progress': { id: string }
  '/(practitioner)/programs': undefined
  '/(practitioner)/programs/create': undefined
  '/(practitioner)/programs/[id]': { id: string }
  '/(practitioner)/exercises': undefined
  '/(practitioner)/exercises/create': undefined
  '/(practitioner)/exercises/[id]': { id: string }
  '/(practitioner)/schedule': undefined
}

export type PatientRouteParams = {
  '/(patient)': undefined
  '/(patient)/schedule': undefined
  '/(patient)/history': undefined
  '/(patient)/exercise/[id]': { id: string }
}
